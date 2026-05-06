import requests
import time
from rest_framework.response import Response
from .serializer import *
from rest_framework.decorators import api_view, permission_classes
from rest_framework import settings, status
from rest_framework.permissions import IsAuthenticated, AllowAny
from store.models import *
from django.db import models
from django.db.models import Case, When
from django.core.mail import send_mail
from django.conf import settings
from google.oauth2 import id_token
from google.auth.transport import requests as google_requests


@api_view(["POST", "OPTIONS"])
@permission_classes([AllowAny])
def google_login(request):
    if request.method == "OPTIONS":
        return Response(status=status.HTTP_200_OK)

    token = request.data.get("token")
    print(f"Google login attempt. Token present: {bool(token)}")

    if not token:
        print("Error: Token required but not provided")
        return Response({"error": "Token required"}, status=status.HTTP_400_BAD_REQUEST)

    try:
        # Verify the token with Google
        try:
            print("Attempting to verify Google token...")
            idinfo = id_token.verify_oauth2_token(
                token,
                google_requests.Request(),
                "842845054264-1d29bi8q3qtcsigqbktdtq1391j6dgma.apps.googleusercontent.com",
            )
            print(f"Token verified successfully. Email: {idinfo.get('email')}")
        except ValueError as e:
            print(f"Google token verification failed: {e}")
            return Response(
                {"error": "Invalid Google token. Please try again."},
                status=status.HTTP_400_BAD_REQUEST
            )

        # Check if the token was issued to the correct client
        if idinfo.get('aud') != "842845054264-1d29bi8q3qtcsigqbktdtq1391j6dgma.apps.googleusercontent.com":
            print(f"Token audience mismatch. Expected: 842845054264-1d29bi8q3qtcsigqbktdtq1391j6dgma.apps.googleusercontent.com, Got: {idinfo.get('aud')}")
            return Response(
                {"error": "Token was not issued for this application"},
                status=status.HTTP_400_BAD_REQUEST
            )

        # Check if token is expired
        if idinfo.get('exp') < int(time.time()):
            print("Token has expired")
            return Response(
                {"error": "Token has expired. Please try again."},
                status=status.HTTP_400_BAD_REQUEST
            )

        email = idinfo.get("email")
        first_name = idinfo.get("given_name", "")
        last_name = idinfo.get("family_name", "")
        username = email.split("@")[0]

        print(f"Processing user: {email}, {first_name} {last_name}")

        # Get or create user
        user, created = User.objects.get_or_create(
            email=email,
            defaults={
                "username": username,
                "first_name": first_name,
                "last_name": last_name,
            },
        )

        print(f"User {'created' if created else 'retrieved'}: {user.id}")

        # If user already exists, update their name
        if not created:
            user.first_name = first_name
            user.last_name = last_name
            user.save()

        # Generate JWT tokens
        from rest_framework_simplejwt.tokens import RefreshToken

        refresh = RefreshToken.for_user(user)

        print("Login successful, returning tokens")

        return Response(
            {
                "access": str(refresh.access_token),
                "refresh": str(refresh),
                "user": {
                    "id": user.id,
                    "email": user.email,
                    "first_name": user.first_name,
                    "last_name": user.last_name,
                },
            }
        )

    except Exception as e:
        print(f"Google login error: {e}")
        import traceback
        traceback.print_exc()
        return Response(
            {"error": f"Google login failed: {str(e)}"},
            status=status.HTTP_400_BAD_REQUEST
        )


def is_admin(user):
    return user.is_staff or user.is_superuser


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def admin_dashboard(request):
    if not is_admin(request.user):
        return Response({"error": "Unauthorized"}, status=status.HTTP_403_FORBIDDEN)

    # Summary stats
    total_orders = Order.objects.count()
    pending_orders = Order.objects.filter(status="pending").count()
    shipping_orders = Order.objects.filter(status="shipping").count()
    complete_orders = Order.objects.filter(status="complete").count()
    cancelled_orders = Order.objects.filter(status="cancelled").count()
    total_revenue = (
        Order.objects.filter(status="complete").aggregate(
            total=models.Sum("total_price")
        )["total"]
        or 0
    )

    # Recent orders
    recent_orders = Order.objects.all()[:10]
    recent_orders_data = OrderSerializer(recent_orders, many=True).data

    return Response(
        {
            "stats": {
                "total_orders": total_orders,
                "pending_orders": pending_orders,
                "shipping_orders": shipping_orders,
                "complete_orders": complete_orders,
                "cancelled_orders": cancelled_orders,
                "total_revenue": float(total_revenue),
            },
            "recent_orders": recent_orders_data,
        }
    )


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def admin_orders(request):
    if not is_admin(request.user):
        return Response({"error": "Unauthorized"}, status=status.HTTP_403_FORBIDDEN)

    status_filter = request.query_params.get("status", None)
    orders = Order.objects.all()
    if status_filter:
        orders = orders.filter(status=status_filter)

    serializer = OrderSerializer(orders, many=True)
    return Response(serializer.data)


@api_view(["PUT"])
@permission_classes([IsAuthenticated])
def admin_update_order_status(request, order_id):
    if not is_admin(request.user):
        return Response({"error": "Unauthorized"}, status=status.HTTP_403_FORBIDDEN)

    try:
        order = Order.objects.get(id=order_id)
    except Order.DoesNotExist:
        return Response({"error": "Order not found."}, status=status.HTTP_404_NOT_FOUND)

    new_status = request.data.get("status")
    valid_statuses = ["pending", "shipping", "complete", "cancelled"]
    if new_status not in valid_statuses:
        return Response(
            {"error": "Invalid status."}, status=status.HTTP_400_BAD_REQUEST
        )

    order.status = new_status
    order.save()

    # Notify customer of status change
    try:
        send_mail(
            subject=f"Your Order #{order.id} Status Update",
            message=f"""
Hi {order.full_name},

Your order #{order.id} status has been updated to: {order.status.upper()}

{"Your order is on its way!" if order.status == "shipping" else ""}
{"Your order has been delivered. Thank you!" if order.status == "complete" else ""}

Thank you for shopping with us.
            """,
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[order.email],
            fail_silently=True,
        )
    except Exception as e:
        print(f"Email error: {e}")

    serializer = OrderSerializer(order)
    return Response(serializer.data)


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def admin_products(request):
    if not is_admin(request.user):
        return Response({"error": "Unauthorized"}, status=status.HTTP_403_FORBIDDEN)

    from store.models import Product

    products = Product.objects.all().order_by("stock_quantity")
    data = [
        {
            "id": p.id,
            "name": p.name,
            "price": float(p.price),
            "stock_quantity": p.stock_quantity,
            "category": p.category.name if p.category else "Uncategorized",
        }
        for p in products
    ]
    return Response(data)


@api_view(["POST"])
@permission_classes([AllowAny])
def register(request):
    serializer = RegisterSerializer(data=request.data)
    if serializer.is_valid():
        user = serializer.save()
        return Response(
            {"message": "User created successfully", "user": user.id},
            status=status.HTTP_201_CREATED,
        )

    # 👇 ALWAYS handle invalid case
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(["GET"])
@permission_classes([AllowAny])
def get_blog_view(request):
    blog = Blog.objects.all()
    serializers = BlogSerializer(blog, many=True)
    return Response(serializers.data)


@api_view(["GET", "POST"])
@permission_classes([IsAuthenticated])
def product_reviews(request, product_id):
    """Get or create reviews for a specific product"""
    try:
        product = Product.objects.get(id=product_id)
    except Product.DoesNotExist:
        return Response(
            {"error": "Product not found"}, status=status.HTTP_404_NOT_FOUND
        )

    if request.method == "GET":
        reviews = Review.objects.filter(product=product)
        serializer = ReviewSerializer(reviews, many=True)
        return Response(serializer.data)

    elif request.method == "POST":
        # Check if user already reviewed this product
        if Review.objects.filter(product=product, user=request.user).exists():
            return Response(
                {"error": "You have already reviewed this product"},
                status=status.HTTP_400_BAD_REQUEST,
            )

        serializer = ReviewSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save(user=request.user, product=product)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(["PUT", "DELETE"])
@permission_classes([IsAuthenticated])
def review_detail(request, review_id):
    """Update or delete a specific review"""
    try:
        review = Review.objects.get(id=review_id, user=request.user)
    except Review.DoesNotExist:
        return Response({"error": "Review not found"}, status=status.HTTP_404_NOT_FOUND)

    if request.method == "PUT":
        serializer = ReviewSerializer(review, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    elif request.method == "DELETE":
        review.delete()
        return Response(
            {"message": "Review deleted successfully"}, status=status.HTTP_200_OK
        )


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def mark_review_helpful(request, review_id):
    """Mark a review as helpful"""
    try:
        review = Review.objects.get(id=review_id)
        review.helpful_count += 1
        review.save()
        serializer = ReviewSerializer(review)
        return Response(serializer.data)
    except Review.DoesNotExist:
        return Response({"error": "Review not found"}, status=status.HTTP_404_NOT_FOUND)


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def get_wishlist(request):
    """Get user's wishlist"""
    try:
        wishlist, created = Wishlist.objects.get_or_create(user=request.user)
        serializer = WishlistSerializer(wishlist)
        return Response(serializer.data)
    except Exception as e:
        return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def add_to_wishlist(request):
    """Add product to wishlist"""
    product_id = request.data.get("product_id")
    if not product_id:
        return Response(
            {"error": "Product ID is required"}, status=status.HTTP_400_BAD_REQUEST
        )

    try:
        product = Product.objects.get(id=product_id)
    except Product.DoesNotExist:
        return Response(
            {"error": "Product not found"}, status=status.HTTP_404_NOT_FOUND
        )

    try:
        wishlist, created = Wishlist.objects.get_or_create(user=request.user)
        item, item_created = WishlistItem.objects.get_or_create(
            wishlist=wishlist, product=product
        )

        if not item_created:
            return Response(
                {"message": "Product already in wishlist"}, status=status.HTTP_200_OK
            )

        serializer = WishlistSerializer(wishlist)
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    except Exception as e:
        return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


@api_view(["DELETE"])
@permission_classes([IsAuthenticated])
def remove_from_wishlist(request, product_id):
    """Remove product from wishlist"""
    try:
        wishlist = Wishlist.objects.get(user=request.user)
        product = Product.objects.get(id=product_id)
        wishlist_item = WishlistItem.objects.get(wishlist=wishlist, product=product)
        wishlist_item.delete()

        serializer = WishlistSerializer(wishlist)
        return Response(serializer.data, status=status.HTTP_200_OK)
    except (Wishlist.DoesNotExist, Product.DoesNotExist, WishlistItem.DoesNotExist):
        return Response(
            {"error": "Item not found in wishlist"}, status=status.HTTP_404_NOT_FOUND
        )


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def check_wishlist(request, product_id):
    """Check if product is in wishlist"""
    try:
        wishlist = Wishlist.objects.get(user=request.user)
        exists = WishlistItem.objects.filter(
            wishlist=wishlist, product_id=product_id
        ).exists()
        return Response({"is_in_wishlist": exists})
    except Wishlist.DoesNotExist:
        return Response({"is_in_wishlist": False})


@api_view(["GET"])
@permission_classes([AllowAny])
def get_product(request):
    products = Product.objects.all()
    serializer = ProductSerializer(products, many=True)
    return Response(serializer.data)


@api_view(["GET"])
def get_category(request):
    category = Category.objects.all()
    serializer = CategorySerializer(category, many=True)
    return Response(serializer.data)


@api_view(["GET"])
@permission_classes([AllowAny])
def product_detail(request, id):
    try:
        product = Product.objects.get(id=id)
        serializer = ProductSerializer(product)
        return Response(serializer.data)
    except Product.DoesNotExist:
        return Response({"error": "Product not found"}, status=404)


@api_view(["GET"])
@permission_classes([AllowAny])
def get_products_by_category(request):
    """Get products filtered by category"""
    try:
        # Get query parameters
        category_id = request.query_params.get("category_id")
        category_slug = request.query_params.get("category_slug")

        # Start with all products
        queryset = Product.objects.all()

        # Filter by category ID
        if category_id:
            queryset = queryset.filter(category_id=category_id)

        # Filter by category slug
        elif category_slug:
            queryset = queryset.filter(category__slug=category_slug)

        # Optional: Filter featured products
        featured = request.query_params.get("featured", "false").lower() == "true"
        if featured:
            queryset = queryset.filter(is_featured=True)

        # Optional: Sort products
        sort_by = request.query_params.get("sort", "-created_at")
        queryset = queryset.order_by(sort_by)

        # Serialize the data
        serializer = ProductSerializer(queryset, many=True)

        return Response(
            serializer.data,
            status=status.HTTP_200_OK,
        )

    except Exception as e:
        return Response(
            {"status": "error", "message": str(e)},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR,
        )


@api_view(["GET"])
@permission_classes([AllowAny])
def searched_product(request):
    try:
        search = request.query_params.get("search")
        category = request.query_params.get("category")
        min_price = request.query_params.get("min_price")
        max_price = request.query_params.get("max_price")
        sort = request.query_params.get("sort", "relevance")

        queryset = Product.objects.all()

        if search:
            # Search in name and description
            queryset = queryset.filter(
                models.Q(name__icontains=search)
                | models.Q(description__icontains=search)
            )

        # Filter by category
        if category:
            queryset = queryset.filter(category_id=category)

        # Filter by price range
        if min_price:
            queryset = queryset.filter(price__gte=min_price)
        if max_price:
            queryset = queryset.filter(price__lte=max_price)

        # Sort results
        if sort == "price_asc":
            queryset = queryset.order_by("price")
        elif sort == "price_desc":
            queryset = queryset.order_by("-price")
        elif sort == "name_asc":
            queryset = queryset.order_by("name")
        elif sort == "name_desc":
            queryset = queryset.order_by("-name")
        elif sort == "newest":
            queryset = queryset.order_by("-created_at")
        else:  # relevance or default
            # If there's a search term, sort by relevance (name matches first)
            if search:
                queryset = queryset.order_by(
                    models.Case(
                        When(name__icontains=search, then=0),
                        default=1,
                    ),
                    "-created_at",
                )
            else:
                queryset = queryset.order_by("-created_at")

        serializer = ProductSerializer(queryset, many=True)
        return Response(serializer.data)

    except Exception as e:
        return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def get_cart(request):
    cart, _ = Cart.objects.get_or_create(user=request.user)
    serializer = CartSerializer(cart)
    return Response(serializer.data)


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def add_to_cart(request):
    product_id = request.data.get("product_id")
    quantity = request.data.get("quantity", 1)

    if not product_id:
        return Response(
            {"error": "Product ID is required"}, status=status.HTTP_400_BAD_REQUEST
        )

    try:
        product = Product.objects.get(id=product_id)
    except Product.DoesNotExist:
        return Response(
            {"error": "Product not found"}, status=status.HTTP_404_NOT_FOUND
        )

    cart, _ = Cart.objects.get_or_create(user=request.user)

    item, created = CartItem.objects.get_or_create(cart=cart, product=product)

    if not created:
        item.quantity += quantity
    else:
        item.quantity = quantity
    item.save()

    # IMPORTANT: Return the full cart data, not just a message
    serializer = CartSerializer(cart)
    return Response(serializer.data, status=status.HTTP_200_OK)


@api_view(["DELETE"])
@permission_classes([IsAuthenticated])
def remove_from_cart(request, product_id):
    try:
        cart = Cart.objects.get(user=request.user)
        product = Product.objects.get(id=product_id)
        cart_item = CartItem.objects.get(cart=cart, product=product)
        cart_item.delete()

        # Return updated cart
        serializer = CartSerializer(cart)
        return Response(serializer.data, status=status.HTTP_200_OK)
    except (Cart.DoesNotExist, Product.DoesNotExist, CartItem.DoesNotExist):
        return Response(
            {"error": "Item not found in cart"}, status=status.HTTP_404_NOT_FOUND
        )


@api_view(["PUT"])
@permission_classes([IsAuthenticated])
def update_cart(request, product_id):
    try:
        cart = Cart.objects.get(user=request.user)
        item = CartItem.objects.get(cart=cart, product_id=product_id)
        item.quantity = request.data.get("quantity", item.quantity)
        item.save()
        return Response({"message": "Quantity updated"}, status=status.HTTP_200_OK)
    except Cart.DoesNotExist:
        return Response({"error": "Cart not found."}, status=status.HTTP_404_NOT_FOUND)
    except CartItem.DoesNotExist:
        return Response(
            {"error": "Item not found in cart."}, status=status.HTTP_404_NOT_FOUND
        )


@api_view(["DELETE"])
@permission_classes([IsAuthenticated])
def clear_cart(request):
    try:
        cart = Cart.objects.get(user=request.user)
        cart.items.all().delete()

        # Return empty cart
        serializer = CartSerializer(cart)
        return Response(serializer.data, status=status.HTTP_200_OK)
    except Cart.DoesNotExist:
        return Response({"error": "Cart not found"}, status=status.HTTP_404_NOT_FOUND)


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def check_cart(request, product_id):
    """Check if product is in wishlist"""
    try:
        wishlist = Cart.objects.get(user=request.user)
        exists = CartItem.objects.filter(
            wishlist=wishlist, product_id=product_id
        ).exists()
    except Cart.DoesNotExist:
        exists = False

    return Response({"is_in_wishlist": exists})


@api_view(["GET", "PUT"])
@permission_classes([IsAuthenticated])
def user_profile(request):
    user = request.user

    # Auto-create profile if it doesn't exist
    profile, _ = UserProfile.objects.get_or_create(user=user)

    if request.method == "GET":
        serializer = FullUserSerializer(user, context={"request": request})
        return Response(serializer.data)

    if request.method == "PUT":
        # Update name fields
        user.first_name = request.data.get("first_name", user.first_name)
        user.last_name = request.data.get("last_name", user.last_name)
        user.save()

        # Update image if provided
        if "image" in request.FILES:
            profile.image = request.FILES["image"]
            profile.save()

        serializer = FullUserSerializer(user, context={"request": request})
        return Response(serializer.data)


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def create_blog(request):
    user = request.user
    data = request.data

    blog = Blog.objects.create(
        title=request.data["title"],
        excerpt=request.data["excerpt"],
        content=request.data["content"],
        category=request.data["category"],
        categoryColor=request.data["categoryColor"],
        author=user,
        readTime=request.data["readTime"],
        image=request.data.get("image"),
        featured=request.data.get("featured", False),
        likes=request.data.get("likes", 0),
        comments=request.data.get("comments", 0),
        tags=request.data.get("tags", ""),
    )
    serializer = BlogSerializer(blog)
    return Response(serializer.data, status=status.HTTP_201_CREATED)


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def place_order(request):
    user = request.user
    data = request.data

    # Validate required fields
    required = ["full_name", "email", "phone", "address"]
    for field in required:
        if not data.get(field):
            return Response(
                {"error": f"{field} is required."}, status=status.HTTP_400_BAD_REQUEST
            )

    # Get user's cart
    try:
        cart = Cart.objects.get(user=user)
    except Cart.DoesNotExist:
        return Response({"error": "Cart not found."}, status=status.HTTP_404_NOT_FOUND)

    cart_items = cart.items.all()
    if not cart_items:
        return Response(
            {"error": "Your cart is empty."}, status=status.HTTP_400_BAD_REQUEST
        )

    # Create the order
    order = Order.objects.create(
        user=user,
        full_name=data["full_name"],
        email=data["email"],
        phone=data["phone"],
        address=data["address"],
        notes=data.get("notes", ""),
        total_price=cart.total_price,
    )

    # Create order items from cart
    for cart_item in cart_items:
        OrderItem.objects.create(
            order=order,
            product=cart_item.product,
            name=cart_item.product.name,
            price=cart_item.product.price,
            quantity=cart_item.quantity,
        )

    send_sms_to_admin(order)
    # Send email to admin
    try:
        items_text = "\n".join(
            [
                f"- {item.name} x{item.quantity} @ ${item.price}"
                for item in order.items.all()
            ]
        )
        send_mail(
            subject=f"New Order #{order.id} from {order.full_name}",
            message=f"""
New order received!

Order ID: #{order.id}
Customer: {order.full_name}
Email: {order.email}
Phone: {order.phone}
Address: {order.address}
Notes: {order.notes or 'None'}

Items:
{items_text}

Total: ${order.total_price}
            """,
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[settings.ADMIN_EMAIL],
            fail_silently=True,  # Don't crash if email fails
        )

        # Send confirmation email to customer
        send_mail(
            subject=f"Order Confirmed! #{order.id}",
            message=f"""
Hi {order.full_name},

Thank you for your order! We've received it and it's now being processed.

Order ID: #{order.id}
Items:
{items_text}

Total: ${order.total_price}

We'll notify you when your order ships.
            """,
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[order.email],
            fail_silently=False,
        )
    except Exception as e:
        print(f"Email error: {e}")  # Log but don't fail the order

    serializer = OrderSerializer(order)
    return Response(serializer.data, status=status.HTTP_201_CREATED)


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def get_user_orders(request):
    orders = Order.objects.filter(user=request.user)
    serializer = OrderSerializer(orders, many=True)
    return Response(serializer.data)


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def get_order_detail(request, order_id):
    try:
        order = Order.objects.get(id=order_id, user=request.user)
    except Order.DoesNotExist:
        return Response({"error": "Order not found."}, status=status.HTTP_404_NOT_FOUND)
    serializer = OrderSerializer(order)
    return Response(serializer.data)


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def cancel_order(request, order_id):
    try:
        order = Order.objects.get(id=order_id, user=request.user)
    except Order.DoesNotExist:
        return Response({"error": "Order not found."}, status=status.HTTP_404_NOT_FOUND)

    if order.status != "pending":
        return Response(
            {"error": "Only pending orders can be cancelled."},
            status=status.HTTP_400_BAD_REQUEST,
        )

    order.status = "cancelled"
    order.save()

    # Notify admin
    try:
        send_mail(
            subject=f"Order #{order.id} Cancelled by {order.full_name}",
            message=f"""
An order has been cancelled.

Order ID: #{order.id}
Customer: {order.full_name}
Email: {order.email}
Phone: {order.phone}
Total: ${order.total_price}

Please review in the admin dashboard.
            """,
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[settings.ADMIN_EMAIL],
            fail_silently=True,
        )

        # Notify customer
        send_mail(
            subject=f"Your Order #{order.id} Has Been Cancelled",
            message=f"""
Hi {order.full_name},

Your order #{order.id} has been successfully cancelled.

If you did not request this cancellation or have any questions,
please contact us immediately.

Total refund (if applicable): ${order.total_price}
            """,
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[order.email],
            fail_silently=True,
        )
    except Exception as e:
        print(f"Email error: {e}")

    serializer = OrderSerializer(order)
    return Response(serializer.data)


def send_sms_to_admin(order):
    try:
        url = "https://api.ng.termii.com/api/sms/send"
        payload = {
            "to": settings.ADMIN_PHONE_NUMBER,
            "from": "Termii",
            "sms": f"New Order! #{order.id} from {order.full_name}. Total: ${order.total_price}. Check dashboard.",
            "type": "plain",
            "api_key": settings.TERMII_API_KEY,
            "channel": "generic",
        }
        response = requests.post(url, json=payload)
        print("SMS response:", response.json())
    except Exception as e:
        print(f"SMS error: {e}")


# Export Views
@api_view(["GET"])
@permission_classes([AllowAny])
def get_export_products(request):
    """Get all products available for export"""
    try:
        export_products = ExportProduct.objects.filter(available_for_export=True)
        serializer = ExportProductSerializer(export_products, many=True)
        return Response(serializer.data)
    except Exception as e:
        return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


@api_view(["POST"])
@permission_classes([AllowAny])
def create_export_inquiry(request):
    """Create a new export inquiry"""
    try:
        serializer = ExportInquirySerializer(data=request.data)
        if serializer.is_valid():
            inquiry = serializer.save()

            # Send email notification to admin
            try:
                send_mail(
                    subject=f"New Export Inquiry #{inquiry.id} from {inquiry.name}",
                    message=f"""
New export inquiry received!

Inquiry ID: #{inquiry.id}
Name: {inquiry.name}
Email: {inquiry.email}
Company: {inquiry.company or 'N/A'}
Product: {inquiry.product}
Quantity: {inquiry.quantity or 'N/A'}
Country: {inquiry.country}

Message:
{inquiry.message or 'No additional message'}

Please follow up within 24 hours.
                    """,
                    from_email=settings.DEFAULT_FROM_EMAIL,
                    recipient_list=[settings.ADMIN_EMAIL],
                    fail_silently=True,
                )

                # Send confirmation email to customer
                send_mail(
                    subject=f"Export Inquiry Received - #{inquiry.id}",
                    message=f"""
Dear {inquiry.name},

Thank you for your export inquiry!

Inquiry ID: #{inquiry.id}
Product: {inquiry.product}

Our export team will review your inquiry and contact you within 24 hours with a customized quote.

If you have any questions, please contact us at export@naijaexports.com

Best regards,
NaijaExports Team
                    """,
                    from_email=settings.DEFAULT_FROM_EMAIL,
                    recipient_list=[inquiry.email],
                    fail_silently=False,
                )
            except Exception as e:
                print(f"Email error: {e}")

            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    except Exception as e:
        return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def get_export_inquiries(request):
    """Get all export inquiries (admin only)"""
    if not is_admin(request.user):
        return Response({"error": "Unauthorized"}, status=status.HTTP_403_FORBIDDEN)

    try:
        status_filter = request.query_params.get("status", None)
        inquiries = ExportInquiry.objects.all()

        if status_filter:
            inquiries = inquiries.filter(status=status_filter)

        serializer = ExportInquirySerializer(inquiries, many=True)
        return Response(serializer.data)
    except Exception as e:
        return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


@api_view(["PUT"])
@permission_classes([IsAuthenticated])
def update_export_inquiry_status(request, inquiry_id):
    """Update export inquiry status (admin only)"""
    if not is_admin(request.user):
        return Response({"error": "Unauthorized"}, status=status.HTTP_403_FORBIDDEN)

    try:
        inquiry = ExportInquiry.objects.get(id=inquiry_id)
    except ExportInquiry.DoesNotExist:
        return Response({"error": "Inquiry not found"}, status=status.HTTP_404_NOT_FOUND)

    new_status = request.data.get("status")
    valid_statuses = ['pending', 'quoted', 'negotiating', 'confirmed', 'processing', 'shipped', 'completed', 'cancelled']

    if new_status not in valid_statuses:
        return Response({"error": "Invalid status"}, status=status.HTTP_400_BAD_REQUEST)

    inquiry.status = new_status
    inquiry.save()

    # Notify customer of status change
    try:
        send_mail(
            subject=f"Export Inquiry #{inquiry.id} Status Update",
            message=f"""
Dear {inquiry.name},

Your export inquiry #{inquiry.id} status has been updated to: {new_status.upper()}

{"We've sent you a quote. Please review and respond." if new_status == 'quoted' else ""}
{"Your order is being processed." if new_status == 'processing' else ""}
{"Your order has been shipped!" if new_status == 'shipped' else ""}
{"Your export order has been completed successfully!" if new_status == 'completed' else ""}

Thank you for choosing NaijaExports.
            """,
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[inquiry.email],
            fail_silently=True,
        )
    except Exception as e:
        print(f"Email error: {e}")

    serializer = ExportInquirySerializer(inquiry)
    return Response(serializer.data)


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def create_export_order(request):
    """Create a new export order (admin only)"""
    if not is_admin(request.user):
        return Response({"error": "Unauthorized"}, status=status.HTTP_403_FORBIDDEN)

    try:
        data = request.data
        items_data = data.pop('items', [])

        # Create export order
        order = ExportOrder.objects.create(**data)

        # Create order items
        for item_data in items_data:
            ExportOrderItem.objects.create(order=order, **item_data)

        serializer = ExportOrderSerializer(order)
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    except Exception as e:
        return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def get_export_orders(request):
    """Get all export orders (admin only)"""
    if not is_admin(request.user):
        return Response({"error": "Unauthorized"}, status=status.HTTP_403_FORBIDDEN)

    try:
        status_filter = request.query_params.get("status", None)
        orders = ExportOrder.objects.all()

        if status_filter:
            orders = orders.filter(status=status_filter)

        serializer = ExportOrderSerializer(orders, many=True)
        return Response(serializer.data)
    except Exception as e:
        return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


@api_view(["PUT"])
@permission_classes([IsAuthenticated])
def update_export_order_status(request, order_id):
    """Update export order status (admin only)"""
    if not is_admin(request.user):
        return Response({"error": "Unauthorized"}, status=status.HTTP_403_FORBIDDEN)

    try:
        order = ExportOrder.objects.get(id=order_id)
    except ExportOrder.DoesNotExist:
        return Response({"error": "Order not found"}, status=status.HTTP_404_NOT_FOUND)

    new_status = request.data.get("status")
    valid_statuses = ['pending', 'confirmed', 'processing', 'ready', 'shipped', 'delivered', 'cancelled']

    if new_status not in valid_statuses:
        return Response({"error": "Invalid status"}, status=status.HTTP_400_BAD_REQUEST)

    order.status = new_status
    order.save()

    # Notify customer of status change
    try:
        send_mail(
            subject=f"Export Order {order.order_number} Status Update",
            message=f"""
Dear {order.customer_name},

Your export order {order.order_number} status has been updated to: {new_status.upper()}

{"Your order has been confirmed and is being processed." if new_status == 'confirmed' else ""}
{"Your order is ready for shipping." if new_status == 'ready' else ""}
{"Your order has been shipped!" if new_status == 'shipped' else ""}
{"Your order has been delivered successfully!" if new_status == 'delivered' else ""}

Thank you for choosing NaijaExports.
            """,
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[order.customer_email],
            fail_silently=True,
        )
    except Exception as e:
        print(f"Email error: {e}")

    serializer = ExportOrderSerializer(order)
    return Response(serializer.data)

from rest_framework import serializers
from store.models import *


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["id", "first_name", "last_name", "email"]


class UserProfileSerializer(serializers.ModelSerializer):
    image_url = serializers.SerializerMethodField()
    first_name = serializers.CharField(source="user.first_name")
    last_name = serializers.CharField(source="user.last_name")

    class Meta:
        model = UserProfile
        fields = ["image_url", "first_name", "last_name"]

    def get_image_url(self, obj):
        request = self.context.get("request")
        if obj.image and request:
            return request.build_absolute_uri(obj.image.url)
        return None

    def update(self, instance, validated_data):
        # Update User fields
        user_data = validated_data.pop("user", {})
        instance.user.first_name = user_data.get("first_name", instance.user.first_name)
        instance.user.last_name = user_data.get("last_name", instance.user.last_name)
        instance.user.save()

        # Update image
        if "image" in validated_data:
            instance.image = validated_data["image"]
        instance.save()
        return instance


class FullUserSerializer(serializers.ModelSerializer):
    image_url = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = [
            "id",
            "username",
            "email",
            "first_name",
            "last_name",
            "image_url",
            "is_staff",
        ]
        read_only_fields = ["id", "email"]

    def get_image_url(self, obj):
        request = self.context.get("request")
        try:
            if obj.profile.image and request:
                return request.build_absolute_uri(obj.profile.image.url)
        except UserProfile.DoesNotExist:
            pass
        return None


class RegisterSerializer(serializers.ModelSerializer):
    password1 = serializers.CharField(write_only=True)
    password2 = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ["first_name", "last_name", "email", "password1", "password2"]

    def validate(self, data):
        if data["password1"] != data["password2"]:
            raise serializers.ValidationError("Passwords do not match")
        return data

    def create(self, validated_data):
        validated_data.pop("password2")  # remove confirmation field
        password = validated_data.pop("password1")

        user = User.objects.create_user(password=password, **validated_data)
        return user


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = "__all__"


class ProductSerializer(serializers.ModelSerializer):
    category = CategorySerializer(read_only=True)

    class Meta:
        model = Product
        fields = "__all__"


class BlogSerializer(serializers.ModelSerializer):
    image = serializers.SerializerMethodField()
    author_name = serializers.CharField(source="author.get_full_name", read_only=True)
    author_email = serializers.CharField(source="author.email", read_only=True)

    class Meta:
        model = Blog
        fields = [
            "id",
            "title",
            "excerpt",
            "content",
            "category",
            "categoryColor",
            "author",
            "author_name",
            "author_email",
            "date",
            "readTime",
            "image",
            "featured",
            "likes",
            "comments",
            "tags",
        ]


class ReviewSerializer(serializers.ModelSerializer):
    user_name = serializers.CharField(source="user.get_full_name", read_only=True)
    user_email = serializers.CharField(source="user.email", read_only=True)
    product_name = serializers.CharField(source="product.name", read_only=True)

    class Meta:
        model = Review
        fields = [
            "id",
            "product",
            "product_name",
            "user",
            "user_name",
            "user_email",
            "rating",
            "title",
            "comment",
            "created_at",
            "updated_at",
            "is_verified_purchase",
            "helpful_count",
        ]
        read_only_fields = [
            "id",
            "created_at",
            "updated_at",
            "is_verified_purchase",
            "helpful_count",
        ]


class WishlistItemSerializer(serializers.ModelSerializer):
    product = ProductSerializer(read_only=True)
    product_id = serializers.IntegerField(write_only=True)

    class Meta:
        model = WishlistItem
        fields = ["id", "product", "product_id", "added_at"]


class WishlistSerializer(serializers.ModelSerializer):
    items = WishlistItemSerializer(many=True, read_only=True)
    item_count = serializers.SerializerMethodField()

    class Meta:
        model = Wishlist
        fields = ["id", "items", "item_count", "created_at", "updated_at"]

    def get_item_count(self, obj):
        return obj.items.count()


class CartItemSerializer(serializers.ModelSerializer):
    product = ProductSerializer(read_only=True)
    product_id = serializers.IntegerField(write_only=True)

    def get_total_price(self, obj):
        return obj.product.price * obj.quantity

    total_price = serializers.SerializerMethodField()

    class Meta:
        model = CartItem
        fields = ["id", "product", "product_id", "quantity", "total_price"]


class CartSerializer(serializers.ModelSerializer):
    items = CartItemSerializer(many=True, read_only=True)
    total_items = serializers.SerializerMethodField()
    total_price = serializers.SerializerMethodField()

    def get_total_items(self, obj):
        return sum(item.quantity for item in obj.items.all())

    def get_total_price(self, obj):
        return sum(item.product.price * item.quantity for item in obj.items.all())

    class Meta:
        model = Cart
        fields = ["id", "items", "total_items", "total_price"]


class OrderItemSerializer(serializers.ModelSerializer):
    subtotal = serializers.ReadOnlyField()

    class Meta:
        model = OrderItem
        fields = ["id", "product", "name", "price", "quantity", "subtotal"]


class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True)

    class Meta:
        model = Order
        fields = [
            "id",
            "full_name",
            "email",
            "phone",
            "address",
            "notes",
            "status",
            "total_price",
            "items",
            "created_at",
        ]
        read_only_fields = ["id", "status", "total_price", "created_at"]


# Export Serializers
class ExportProductSerializer(serializers.ModelSerializer):
    product_name = serializers.CharField(source='product.name', read_only=True)
    product_description = serializers.CharField(source='product.description', read_only=True)
    product_price = serializers.DecimalField(source='product.price', max_digits=10, decimal_places=2, read_only=True)
    product_image = serializers.ImageField(source='product.image_url', read_only=True)

    class Meta:
        model = ExportProduct
        fields = [
            'id',
            'product',
            'product_name',
            'product_description',
            'product_price',
            'product_image',
            'moq',
            'packaging',
            'certifications',
            'lead_time',
            'export_price',
            'available_for_export',
            'created_at',
            'updated_at',
        ]


class ExportInquirySerializer(serializers.ModelSerializer):
    class Meta:
        model = ExportInquiry
        fields = [
            'id',
            'name',
            'email',
            'company',
            'product',
            'quantity',
            'country',
            'message',
            'status',
            'created_at',
            'updated_at',
        ]
        read_only_fields = ['id', 'status', 'created_at', 'updated_at']


class ExportOrderItemSerializer(serializers.ModelSerializer):
    product_details = ProductSerializer(source='product', read_only=True)

    class Meta:
        model = ExportOrderItem
        fields = [
            'id',
            'order',
            'product',
            'product_name',
            'product_details',
            'quantity',
            'unit_price',
            'total_price',
        ]


class ExportOrderSerializer(serializers.ModelSerializer):
    items = ExportOrderItemSerializer(many=True, read_only=True)
    inquiry_details = ExportInquirySerializer(source='inquiry', read_only=True)

    class Meta:
        model = ExportOrder
        fields = [
            'id',
            'order_number',
            'customer_name',
            'customer_email',
            'customer_company',
            'customer_phone',
            'customer_address',
            'destination_country',
            'shipping_method',
            'status',
            'total_amount',
            'notes',
            'inquiry',
            'inquiry_details',
            'items',
            'created_at',
            'updated_at',
        ]
        read_only_fields = ['id', 'order_number', 'created_at', 'updated_at']

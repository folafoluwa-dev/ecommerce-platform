from django.db import models
from django.contrib.auth.models import AbstractUser, BaseUserManager


class UserManager(BaseUserManager):
    def create_user(self, first_name, last_name, email, password=None, **extra_fields):
        if not email:
            raise ValueError("The email has not been sent")
        email = self.normalize_email(email)
        user = self.model(
            email=email, first_name=first_name, last_name=last_name, **extra_fields
        )
        user.set_password(password)
        user.save()
        return user

    def create_superuser(
        self, first_name, last_name, email, password=None, **extra_fields
    ):
        extra_fields.setdefault("is_staff", True)
        extra_fields.setdefault("is_superuser", True)
        extra_fields.setdefault("is_active", True)

        user = self.create_user(first_name, last_name, email, password, **extra_fields)
        return user


class User(AbstractUser):
    first_name = models.CharField(unique=False, max_length=20)
    last_name = models.CharField(unique=False, max_length=20)
    username = None
    email = models.EmailField(unique=True)

    USERNAME_FIELD = "email"
    REQUIRED_FIELDS = ["first_name", "last_name"]

    objects = UserManager()

    def __str__(self):
        return f"{self.first_name},{self.last_name},{self.email},{self.password}"


class Category(models.Model):
    name = models.CharField(max_length=100, unique=True)
    display = models.ImageField(upload_to="visuals", null=True, blank=True)
    count = models.IntegerField(default=1)
    href = models.CharField(max_length=100, null=True, blank=True, unique=True)
    froms = models.CharField(max_length=100, null=True, blank=True, unique=True)
    to = models.CharField(max_length=100, null=True, blank=True, unique=True)
    wide = models.BooleanField(default=False)

    slug = models.SlugField(unique=True)

    def __str__(self):
        return self.name

    @property
    def product_count(self):
        return self.products.count()


class Tags(models.Model):
    tag = models.CharField(max_length=100, unique=True)

    def __str__(self):
        return self.tag


class Product(models.Model):
    name = models.CharField(max_length=255)
    description = models.TextField()
    price = models.DecimalField(max_digits=10, decimal_places=2, default=1500)
    old_price = models.DecimalField(max_digits=10, decimal_places=2, default=1000)
    rating = models.DecimalField(max_digits=3, decimal_places=1, default=10)
    review_summary = models.CharField(max_length=200, blank=True, null=True)
    stock_quantity = models.PositiveIntegerField(default=10)
    tags = models.ForeignKey(
        Tags, related_name="tags", on_delete=models.CASCADE, null=True, blank=True
    )
    category = models.ForeignKey(
        Category, related_name="products", on_delete=models.CASCADE
    )
    image_url = models.ImageField(upload_to="product", null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    stock_quantity = models.PositiveIntegerField(default=10, blank=False, null=True)

    def __str__(self):
        return self.name


class UserProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name="profile")
    address = models.CharField(max_length=255, blank=True)
    phone_number = models.CharField(max_length=20, blank=True, null=True)
    image = models.ImageField(upload_to="profiles", null=True, blank=True)

    def __str__(self):
        return self.user.username


class Order(models.Model):
    STATUS_CHOICES = [
        ("pending", "Pending"),
        ("shipping", "Shipping"),
        ("complete", "Complete"),
        ("cancelled", "Cancelled"),  # ✅ add this
    ]

    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name="orders")
    full_name = models.CharField(max_length=255, default="")
    email = models.EmailField(default="")
    phone = models.CharField(max_length=20, default="")
    address = models.TextField(default="")
    notes = models.TextField(blank=True, null=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default="pending")
    total_price = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Order #{self.id} by {self.user.username} — {self.status}"

    class Meta:
        ordering = ["-created_at"]


class OrderItem(models.Model):
    order = models.ForeignKey(Order, on_delete=models.CASCADE, related_name="items")
    product = models.ForeignKey("store.Product", on_delete=models.SET_NULL, null=True)
    name = models.CharField(
        max_length=255, default=""
    )  # snapshot in case product is deleted
    price = models.DecimalField(max_digits=10, decimal_places=2)
    quantity = models.IntegerField(default=1)

    def __str__(self):
        return f"{self.quantity}x {self.name}"

    @property
    def subtotal(self):
        return float(self.price) * int(self.quantity)


class Cart(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name="cart")
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Cart for {self.user.username}"

    @property
    def total_price(self):
        return sum(float(item.price) * item.quantity for item in self.items.all())

    @property
    def total_price(self):
        return sum(item.subtotal for item in self.items.all())

    class Meta:
        ordering = ["-updated_at"]


class CartItem(models.Model):
    cart = models.ForeignKey(Cart, on_delete=models.CASCADE, related_name="items")
    product = models.ForeignKey(
        "Product", on_delete=models.CASCADE, related_name="cart_items"
    )
    quantity = models.PositiveIntegerField(default=1)
    added_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ["cart", "product"]

    def __str__(self):
        return f"{self.quantity} x {self.product.name}"

    # Find your CartItem model and fix the subtotal property

    @property
    def subtotal(self):
        return float(self.product.price) * self.quantity  # ✅ use product.price

    def save(self, *args, **kwargs):
        if self.quantity > self.product.stock_quantity:
            raise ValueError(f"Only {self.product.stock_quantity} items available")
        super().save(*args, **kwargs)


class Blog(models.Model):
    title = models.CharField(max_length=150, null=False, blank=False)
    excerpt = models.TextField()
    content = models.TextField()
    category = models.TextField()
    categoryColor = models.CharField(max_length=30, null=False, blank=False)
    author = models.ForeignKey(User, on_delete=models.CASCADE)
    date = models.DateField(auto_now_add=True)
    readTime = models.CharField(max_length=25, null=False, blank=False)
    image = models.ImageField(upload_to="blog/", null=True, blank=True)
    featured = models.BooleanField(default=False)
    likes = models.PositiveIntegerField(default=1)
    comments = models.PositiveIntegerField(default=1)
    tags = models.TextField()


class Review(models.Model):
    RATING_CHOICES = [
        (1, '1 Star'),
        (2, '2 Stars'),
        (3, '3 Stars'),
        (4, '4 Stars'),
        (5, '5 Stars'),
    ]

    product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name='reviews')
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='reviews')
    rating = models.IntegerField(choices=RATING_CHOICES)
    title = models.CharField(max_length=200)
    comment = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    is_verified_purchase = models.BooleanField(default=False)
    helpful_count = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['-created_at']
        unique_together = ['product', 'user']  # One review per user per product

    def __str__(self):
        return f"{self.user.email}'s review for {self.product.name}"


class Wishlist(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='wishlist')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Wishlist for {self.user.email}"

    @property
    def item_count(self):
        return self.items.count()


class WishlistItem(models.Model):
    wishlist = models.ForeignKey(Wishlist, on_delete=models.CASCADE, related_name='items')
    product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name='wishlist_items')
    added_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ['wishlist', 'product']
        ordering = ['-added_at']

    def __str__(self):
        return f"{self.product.name} in wishlist"


# Export Models
class ExportInquiry(models.Model):
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('quoted', 'Quoted'),
        ('negotiating', 'Negotiating'),
        ('confirmed', 'Confirmed'),
        ('processing', 'Processing'),
        ('shipped', 'Shipped'),
        ('completed', 'Completed'),
        ('cancelled', 'Cancelled'),
    ]

    name = models.CharField(max_length=255)
    email = models.EmailField()
    company = models.CharField(max_length=255, blank=True, null=True)
    product = models.CharField(max_length=255)
    quantity = models.CharField(max_length=100, blank=True, null=True)
    country = models.CharField(max_length=100)
    message = models.TextField(blank=True, null=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Export Inquiry #{self.id} - {self.name} - {self.product}"

    class Meta:
        ordering = ['-created_at']


class ExportProduct(models.Model):
    product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name='export_details')
    moq = models.CharField(max_length=100, default="500kg")
    packaging = models.CharField(max_length=255, default="Vacuum-sealed bags")
    certifications = models.CharField(max_length=255, default="NAFDAC, Phytosanitary")
    lead_time = models.CharField(max_length=100, default="2-3 weeks")
    export_price = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    available_for_export = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Export Details for {self.product.name}"

    class Meta:
        verbose_name = "Export Product"
        verbose_name_plural = "Export Products"


class ExportOrder(models.Model):
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('confirmed', 'Confirmed'),
        ('processing', 'Processing'),
        ('ready', 'Ready for Shipping'),
        ('shipped', 'Shipped'),
        ('delivered', 'Delivered'),
        ('cancelled', 'Cancelled'),
    ]

    SHIPPING_METHOD_CHOICES = [
        ('air', 'Air Freight'),
        ('sea_lcl', 'Sea Freight (LCL)'),
        ('sea_fcl', 'Sea Freight (FCL)'),
        ('express', 'Express Courier'),
    ]

    inquiry = models.ForeignKey(ExportInquiry, on_delete=models.SET_NULL, null=True, blank=True, related_name='orders')
    order_number = models.CharField(max_length=50, unique=True)
    customer_name = models.CharField(max_length=255)
    customer_email = models.EmailField()
    customer_company = models.CharField(max_length=255, blank=True, null=True)
    customer_phone = models.CharField(max_length=20, blank=True, null=True)
    customer_address = models.TextField()
    destination_country = models.CharField(max_length=100)
    shipping_method = models.CharField(max_length=20, choices=SHIPPING_METHOD_CHOICES)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    total_amount = models.DecimalField(max_digits=12, decimal_places=2)
    notes = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Export Order {self.order_number}"

    def save(self, *args, **kwargs):
        if not self.order_number:
            # Generate unique order number
            import random
            import string
            prefix = "EXP"
            random_str = ''.join(random.choices(string.ascii_uppercase + string.digits, k=8))
            self.order_number = f"{prefix}-{random_str}"
        super().save(*args, **kwargs)

    class Meta:
        ordering = ['-created_at']


class ExportOrderItem(models.Model):
    order = models.ForeignKey(ExportOrder, on_delete=models.CASCADE, related_name='items')
    product = models.ForeignKey(Product, on_delete=models.SET_NULL, null=True)
    product_name = models.CharField(max_length=255)
    quantity = models.CharField(max_length=100)
    unit_price = models.DecimalField(max_digits=10, decimal_places=2)
    total_price = models.DecimalField(max_digits=12, decimal_places=2)

    def __str__(self):
        return f"{self.product_name} - {self.quantity}"

    def save(self, *args, **kwargs):
        # Calculate total price
        self.total_price = float(self.unit_price) * float(self.quantity)
        super().save(*args, **kwargs)

    class Meta:
        verbose_name = "Export Order Item"
        verbose_name_plural = "Export Order Items"

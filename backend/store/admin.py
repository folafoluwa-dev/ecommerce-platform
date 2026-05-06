from django.contrib import admin
from .models import *

@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ['name', 'slug', 'product_count']
    prepopulated_fields = {'slug': ('name',)}

@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ['name', 'category', 'price', 'stock_quantity', 'created_at']
    list_filter = ['category', 'created_at']
    search_fields = ['name', 'description']

@admin.register(Tags)
class TagsAdmin(admin.ModelAdmin):
    list_display = ['tag']

@admin.register(User)
class UserAdmin(admin.ModelAdmin):
    list_display = ['email', 'first_name', 'last_name', 'is_staff']
    search_fields = ['email', 'first_name', 'last_name']

@admin.register(UserProfile)
class UserProfileAdmin(admin.ModelAdmin):
    list_display = ['user', 'phone_number']

@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = ['id', 'user', 'full_name', 'status', 'total_price', 'created_at']
    list_filter = ['status', 'created_at']
    search_fields = ['full_name', 'email', 'order_number']

@admin.register(OrderItem)
class OrderItemAdmin(admin.ModelAdmin):
    list_display = ['order', 'product', 'name', 'quantity', 'subtotal']

@admin.register(Cart)
class CartAdmin(admin.ModelAdmin):
    list_display = ['user', 'created_at', 'total_price']

@admin.register(CartItem)
class CartItemAdmin(admin.ModelAdmin):
    list_display = ['cart', 'product', 'quantity', 'subtotal']

@admin.register(Blog)
class BlogAdmin(admin.ModelAdmin):
    list_display = ['title', 'author', 'category', 'featured', 'date']
    list_filter = ['featured', 'category', 'date']
    search_fields = ['title', 'content']

@admin.register(Review)
class ReviewAdmin(admin.ModelAdmin):
    list_display = ['product', 'user', 'rating', 'created_at']
    list_filter = ['rating', 'created_at']
    search_fields = ['title', 'comment']

@admin.register(Wishlist)
class WishlistAdmin(admin.ModelAdmin):
    list_display = ['user', 'item_count', 'created_at']

@admin.register(WishlistItem)
class WishlistItemAdmin(admin.ModelAdmin):
    list_display = ['wishlist', 'product', 'added_at']

# Export Models Admin
@admin.register(ExportInquiry)
class ExportInquiryAdmin(admin.ModelAdmin):
    list_display = ['id', 'name', 'email', 'company', 'product', 'country', 'status', 'created_at']
    list_filter = ['status', 'created_at', 'country']
    search_fields = ['name', 'email', 'company', 'product']
    readonly_fields = ['created_at', 'updated_at']
    fieldsets = (
        ('Contact Information', {
            'fields': ('name', 'email', 'company')
        }),
        ('Product Information', {
            'fields': ('product', 'quantity', 'country')
        }),
        ('Additional Details', {
            'fields': ('message', 'status')
        }),
        ('Timestamps', {
            'fields': ('created_at', 'updated_at'),
            'classes': ('collapse',)
        }),
    )

@admin.register(ExportProduct)
class ExportProductAdmin(admin.ModelAdmin):
    list_display = ['product', 'moq', 'packaging', 'available_for_export', 'export_price', 'lead_time']
    list_filter = ['available_for_export', 'created_at']
    search_fields = ['product__name', 'certifications']
    readonly_fields = ['created_at', 'updated_at']

@admin.register(ExportOrder)
class ExportOrderAdmin(admin.ModelAdmin):
    list_display = ['order_number', 'customer_name', 'customer_company', 'destination_country', 'shipping_method', 'status', 'total_amount', 'created_at']
    list_filter = ['status', 'shipping_method', 'created_at', 'destination_country']
    search_fields = ['order_number', 'customer_name', 'customer_email', 'customer_company']
    readonly_fields = ['order_number', 'created_at', 'updated_at']
    fieldsets = (
        ('Customer Information', {
            'fields': ('customer_name', 'customer_email', 'customer_company', 'customer_phone', 'customer_address')
        }),
        ('Order Details', {
            'fields': ('order_number', 'destination_country', 'shipping_method', 'status', 'total_amount')
        }),
        ('Related Inquiry', {
            'fields': ('inquiry',)
        }),
        ('Additional Information', {
            'fields': ('notes',)
        }),
        ('Timestamps', {
            'fields': ('created_at', 'updated_at'),
            'classes': ('collapse',)
        }),
    )

@admin.register(ExportOrderItem)
class ExportOrderItemAdmin(admin.ModelAdmin):
    list_display = ['order', 'product_name', 'quantity', 'unit_price', 'total_price']
    list_filter = ['order']
    search_fields = ['product_name', 'order__order_number']

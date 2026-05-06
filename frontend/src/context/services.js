import api from "../api.js";

export const CartService = {
    getCart: async () => {
        try {
            const response = await api.get('/api/cart/');
            return response.data;
        } catch (error) {
            throw error;
        }
    },
    updateQuantity: async (productId, quantity) => {
        try {
            const response = await api.patch(`/api/cart/update/${productId}/`, { quantity });
            return response.data;
        } catch (error) {
            console.error("Error updating quantity:", error);
            throw error;
        }
    },
    addToCart: async (productId, quantity) => {
        try {
            console.log("POST to /api/cart/add/ with:", { product_id: productId, quantity });
            const response = await api.post('/api/cart/add/', {
                product_id: productId,
                quantity: quantity
            });
            console.log("Add to cart response:", response.data);
            return response.data;
        } catch (error) {
            console.error("Error adding to cart:", error.response?.status, error.response?.data);
            throw error;
        }
    },

    removeFromCart: async (productId) => {
        try {
            console.log("DELETE from /api/cart/remove/", productId);
            const response = await api.delete(`/api/cart/remove/${productId}/`);
            console.log("Remove response:", response.data);
            return response.data;
        } catch (error) {
            console.error("Error removing from cart:", error.response?.status, error.response?.data);
            throw error;
        }
    },
    updateCart: async (productId, quantity) => {
        try {
            const response = await api.put(`/api/cart/update/${productId}/`, { quantity: quantity });
            return response.data;
        } catch (error) {
            console.error("Error updating cart:", error);
            return null;
        }
    },
    checkCart: async (productId) => {
        try {
            const response = await api.get(`/api/check/${productId}/`);
            return response.data;
        } catch (error) {
            console.error("Error checking cart:", error);
            return null;
        }
    },
    clearCart: async () => {
        try {
            const response = await api.delete('/api/cart/clear/');
            return response.data;
        } catch (error) {
            console.error("Error clearing cart:", error);
            return null;
        }
    }

}

// services.js — add this below CartService
export const ProductService = {
    getProducts: async (params = {}) => {
        try {
            const response = await api.get('/api/product-list/', { params });
            console.log("Products response:", response.data);
            return response.data;
        } catch (error) {
            console.error("Error fetching products:", error);
            throw error;
        }
    },

    getCategories: async () => {
        try {
            const response = await api.get('/api/category-list/');
            console.log("Categories response:", response.data);
            return response.data;
        } catch (error) {
            console.error("Error fetching categories:", error);
            throw error;
        }
    },

    getProductsByCategory: async (categoryId) => {
        try {
            const response = await api.get('/api/products/by-category/', {
                params: { category_id: categoryId }
            });
            return response.data;
        } catch (error) {
            console.error("Error fetching by category:", error);
            throw error;
        }
    }
};

export const UserService = {
    getProfile: async () => {
        try {
            const response = await api.get('/api/user/profile/');
            return response.data;
        } catch (error) {
            console.error("Error fetching profile:", error);
            throw error;
        }
    },

    updateProfile: async (formData) => {
        try {
            const response = await api.put('/api/user/profile/', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                }
            });
            return response.data;
        } catch (error) {
            console.error("Error updating profile:", error);
            throw error;
        }
    },
};

export const OrderService = {
    placeOrder: async (orderData) => {
        try {
            const response = await api.post('/api/orders/place/', orderData);
            return response.data;
        } catch (error) {
            console.error("Error placing order:", error);
            throw error;
        }
    },

    getOrders: async () => {
        try {
            const response = await api.get('/api/orders/');
            return response.data;
        } catch (error) {
            console.error("Error fetching orders:", error);
            throw error;
        }
    },

    getOrderDetail: async (orderId) => {
        try {
            const response = await api.get(`/api/orders/${orderId}/`);
            return response.data;
        } catch (error) {
            console.error("Error fetching order detail:", error);
            throw error;
        }
    },
    // inside OrderService:
    cancelOrder: async (orderId) => {
        try {
            const response = await api.post(`/api/orders/${orderId}/cancel/`);
            return response.data;
        } catch (error) {
            console.error("Error cancelling order:", error);
            throw error;
        }
    },
};

export const AdminService = {
    getDashboard: async () => {
        try {
            const response = await api.get('/api/admin-dashboard/');
            return response.data;
        } catch (error) {
            console.error("Error fetching dashboard:", error);
            throw error;
        }
    },

    getOrders: async (status = '') => {
        try {
            const response = await api.get('/api/admin-orders/', {
                params: status ? { status } : {}
            });
            return response.data;
        } catch (error) {
            console.error("Error fetching admin orders:", error);
            throw error;
        }
    },

    updateOrderStatus: async (orderId, status) => {
        try {
            const response = await api.put(`/api/admin-orders/${orderId}/status/`, { status });
            return response.data;
        } catch (error) {
            console.error("Error updating order status:", error);
            throw error;
        }
    },

    getProducts: async () => {
        try {
            const response = await api.get('/api/admin-products/');
            return response.data;
        } catch (error) {
            console.error("Error fetching products:", error);
            throw error;
        }
    },
};

export const BlogService = {
    getBlogs: async () => {
        try {
            const response = await api.get('/api/blog/');
            console.log("Blogs response:", response.data);
            return response.data;
        } catch (error) {
            console.error("Error fetching blogs:", error);
            throw error;
        }
    },

    createBlog: async (blogData) => {
        try {
            const response = await api.post('/api/add/blog/', blogData);
            console.log("Create blog response:", response.data);
            return response.data;
        } catch (error) {
            console.error("Error creating blog:", error);
            throw error;
        }
    },
};

export const ReviewService = {
    getProductReviews: async (productId) => {
        try {
            const response = await api.get(`/api/products/${productId}/reviews/`);
            console.log("Product reviews response:", response.data);
            return response.data;
        } catch (error) {
            console.error("Error fetching product reviews:", error);
            throw error;
        }
    },

    createReview: async (productId, reviewData) => {
        try {
            const response = await api.post(`/api/products/${productId}/reviews/`, reviewData);
            console.log("Create review response:", response.data);
            return response.data;
        } catch (error) {
            console.error("Error creating review:", error);
            throw error;
        }
    },

    updateReview: async (reviewId, reviewData) => {
        try {
            const response = await api.put(`/api/reviews/${reviewId}/`, reviewData);
            console.log("Update review response:", response.data);
            return response.data;
        } catch (error) {
            console.error("Error updating review:", error);
            throw error;
        }
    },

    deleteReview: async (reviewId) => {
        try {
            const response = await api.delete(`/api/reviews/${reviewId}/`);
            console.log("Delete review response:", response.data);
            return response.data;
        } catch (error) {
            console.error("Error deleting review:", error);
            throw error;
        }
    },

    markReviewHelpful: async (reviewId) => {
        try {
            const response = await api.post(`/api/reviews/${reviewId}/helpful/`);
            console.log("Mark review helpful response:", response.data);
            return response.data;
        } catch (error) {
            console.error("Error marking review helpful:", error);
            throw error;
        }
    },
};

export const WishlistService = {
    getWishlist: async () => {
        try {
            const response = await api.get('/api/wishlist/');
            console.log("Wishlist response:", response.data);
            return response.data;
        } catch (error) {
            console.error("Error fetching wishlist:", error);
            throw error;
        }
    },

    addToWishlist: async (productId) => {
        try {
            const response = await api.post('/api/wishlist/add/', { product_id: productId });
            console.log("Add to wishlist response:", response.data);
            return response.data;
        } catch (error) {
            console.error("Error adding to wishlist:", error);
            throw error;
        }
    },

    removeFromWishlist: async (productId) => {
        try {
            const response = await api.delete(`/api/wishlist/remove/${productId}/`);
            console.log("Remove from wishlist response:", response.data);
            return response.data;
        } catch (error) {
            console.error("Error removing from wishlist:", error);
            throw error;
        }
    },

    checkWishlist: async (productId) => {
        try {
            const response = await api.get(`/api/wishlist/check/${productId}/`);
            return response.data;
        } catch (error) {
            console.error("Error checking wishlist:", error);
            return { is_in_wishlist: false };
        }
    },
};
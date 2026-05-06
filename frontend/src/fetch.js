import api from "./api.js";

export const fetchProducts = async () => {
    try {
        const response = await api.get('/api/product-list/');
        return response.data;
    } catch (error) {
        console.error('Error fetching products:', error);
        throw error;
    }
};

export const fetchCategories = async () => {
    try {
        const response = await api.get('/api/category-list/');
        return response.data;
    } catch (error) {
        console.error('Error fetching categories:', error);
        throw error;
    }
};

export const fetchCart = async () => {
    try {
        const response = await api.get('/api/cart/');
        return response.data;
    } catch (error) {
        console.error('Error fetching cart:', error);
        throw error;
    }
};

export const addToCart = async (productId, quantity = 1) => {
    try {
        const response = await api.post('/api/cart/add/', { product_id: productId, quantity });
        return response.data;
    } catch (error) {
        console.error('Error adding to cart:', error);
        throw error;
    }
};

export const updateCartItem = async (itemId, quantity) => {
    try {
        const response = await api.put(`/api/cart/update/${itemId}/`, { quantity });
        return response.data;
    } catch (error) {
        console.error('Error updating cart:', error);
        throw error;
    }
};

export const removeCartItem = async (itemId) => {
    try {
        const response = await api.delete(`/api/cart/remove/${itemId}/`);
        return response.data;
    } catch (error) {
        console.error('Error removing item:', error);
        throw error;
    }
};

export const clearCart = async () => {
    try {
        const response = await api.delete('/api/cart/clear/');
        return response.data;
    } catch (error) {
        console.error('Error clearing cart:', error);
        throw error;
    }
};

export const getCartCount = async () => {
    try {
        const cart = await fetchCart();
        return cart.total_items || cart.items?.length || cart.count || 0;
    } catch (error) {
        return 0;
    }
};

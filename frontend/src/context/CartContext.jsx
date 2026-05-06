// src/context/CartContext.jsx
import React, { useContext, useEffect, useState, createContext } from "react";
import { CartService } from "./services.js";

const CartContext = createContext();

const checkAuth = () => {
    const token = localStorage.getItem('access');
    return !!token;
};


export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error("useCart must be used within a CartProvider");
    }
    return context;
};

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState(null);
    const [cartCount, setCartCount] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const loadCart = async () => {

        try {
            setLoading(true);
            const cartData = await CartService.getCart();
            setCart(cartData);
            setCartCount(cartData?.items?.length || 0);
            setError(null);
            setIsAuthenticated(checkAuth());
        } catch (err) {
            if (err.response?.status === 401) {
                // User is not authenticated, initialize empty cart
                setCart({ items: [], total: 0 });
                setCartCount(0);
                setError(null);
                setIsAuthenticated(false);
            } else {
                setError("Failed to load cart");
            }
        } finally {
            setLoading(false);
        }
    };

    const addToCart = async (productId, quantity = 1) => {
        try {
            setLoading(true);
            const response = await CartService.addToCart(productId, quantity);
            console.log("Add to cart response in context:", response);

            // If response has cart data, use it
            if (response && response.items !== undefined) {
                setCart(response);
                setCartCount(response.items?.length || 0);
            } else {
                // Otherwise reload the cart
                await loadCart();
            }

            setError(null);
            return response;
        } catch (err) {
            console.error("Error adding to cart:", err);
            setError("Failed to add item to cart.");
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const removeFromCart = async (productId) => {
        try {
            setLoading(true);
            const response = await CartService.removeFromCart(productId);
            console.log("Remove from cart response:", response);

            // Reload cart after removing
            await loadCart();
            setError(null);
        } catch (err) {
            console.error("Error removing from cart:", err);
            setError("Failed to remove item from cart.");
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const checkCart = async (productId) => {
        try {
            if (!checkAuth()) {
                const guestCart = JSON.parse(localStorage.getItem('guest_cart') || '[]');
                return guestCart.some(item => item.product_id === productId);
            }
            return await CartService.checkCart(productId);
        } catch (err) {
            console.error("Error checking cart:", err);
            return false;
        }
    };

    const clearCart = async () => {
        try {
            setLoading(true);

            if (!checkAuth()) {
                localStorage.removeItem('guest_cart');
                setCart({ items: [], total: 0 });
                setCartCount(0);
                setError(null);
                return;
            }

            await CartService.clearCart();
            await loadCart();
            setError(null);
        } catch (err) {
            console.error("Error clearing cart:", err);
            setError("Failed to clear cart.");
        } finally {
            setLoading(false);
        }
    };

    const toggleCart = async (productId, isInCart) => {
        if (isInCart) {
            return await removeFromCart(productId);
        } else {
            return await addToCart(productId);
        }
    };
    const updateQuantity = async (productId, quantity) => {
        try {
            await CartService.updateCart(productId, quantity);
            const updatedItems = cart.items.map(item => {
                const id = item.product_id || item.product?.id;
                if (id === productId) {
                    return { ...item, quantity };
                }
                return item;
            });

            // Recalculate totals
            const totalItems = updatedItems.reduce((sum, item) => sum + (item.quantity || 1), 0);
            const totalPrice = updatedItems.reduce((sum, item) => {
                const price = item.product?.price || item.product_price || 0;
                return sum + (price * (item.quantity || 1));
            }, 0);

            setCart({ ...cart, items: updatedItems, total_items: totalItems, total_price: totalPrice });
            setCartCount(updatedItems.length);
            setError(null);
        } catch (err) {
            console.error("Error updating quantity:", err);
            throw err;
        }
    };

    useEffect(() => {
        loadCart();
    }, []);

    // Sync guest cart with server when user logs in
    const syncGuestCart = async () => {
        const guestCart = JSON.parse(localStorage.getItem('guest_cart') || '[]');
        if (guestCart.length > 0 && checkAuth()) {
            for (const item of guestCart) {
                try {
                    await CartService.addToCart(item.product_id, item.quantity);
                } catch (err) {
                    console.error("Error syncing cart item:", err);
                }
            }
            localStorage.removeItem('guest_cart');
            await loadCart();
        }
    };

    return (
        <CartContext.Provider value={{
            cart,
            cartCount,
            loading,
            error,
            isAuthenticated,
            addToCart,
            removeFromCart,
            toggleCart,
            checkCart,
            clearCart,
            refreshCart: loadCart,
            syncGuestCart,
            updateQuantity,
        }}>
            {children}
        </CartContext.Provider>
    );
};
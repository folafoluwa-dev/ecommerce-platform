// src/components/ui/HeartButton.jsx
import { useState, useEffect } from 'react';
import { useCart } from '../../context/CartContext.jsx';

function IconHeart({ className, filled = false }) {
    return (
        <svg
            className={className}
            style={{ width: 18, height: 18 }}
            fill={filled ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            viewBox="0 0 24 24"
        >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
    );
}

export default function HeartButton({ productId, className = "", onToggle, size = "md" }) {
    const { toggleCart, checkCart } = useCart();
    const [isInCart, setIsInCart] = useState(false);
    const [loading, setLoading] = useState(false);
    const [animate, setAnimate] = useState(false);

    // Check if product is in cart on mount
    useEffect(() => {
        checkStatus();
    }, [productId]);

    const checkStatus = async () => {
        const result = await checkCart(productId);
        setIsInCart(result.is_in_cart);
    };

    const handleClick = async (e) => {
        e.preventDefault();
        e.stopPropagation();

        if (loading) return;

        setLoading(true);
        setAnimate(true);

        try {
            const result = await toggleCart(productId, isInCart);
            setIsInCart(!isInCart);
            if (onToggle) onToggle(!isInCart, result);

            // Remove animation after 300ms
            setTimeout(() => setAnimate(false), 300);
        } catch (error) {
            console.error('Error toggling cart:', error);
        } finally {
            setLoading(false);
        }
    };

    const sizeClasses = {
        sm: "p-1.5",
        md: "p-2",
        lg: "p-2.5"
    };

    const iconSizes = {
        sm: 14,
        md: 18,
        lg: 22
    };

    return (
        <button
            onClick={handleClick}
            disabled={loading}
            className={`
                ${sizeClasses[size]} 
                rounded-full 
                transition-all 
                duration-200 
                ${isInWishlist
                    ? 'bg-red-500 text-white hover:bg-red-600'
                    : 'bg-white/80 text-gray-400 hover:text-red-500 hover:bg-white'
                }
                ${animate ? 'scale-125' : 'scale-100'}
                shadow-md
                backdrop-blur-sm
                ${className}
            `}
            aria-label={isInCart ? "Remove from cart" : "Add to cart"}
        >
            <IconHeart
                filled={isInCart}
                className="transition-all duration-200"
                style={{ width: iconSizes[size], height: iconSizes[size] }}
            />
        </button>
    );
}

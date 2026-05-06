import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api.js";
import LoadingSpinner from "../components/sections/categories/common/LoadingSpinner.jsx";
import Navbar from "../components/layout/Navbar.jsx";
import Footer from "../components/layout/Footer.jsx";
import ProductReviews from "../components/product/ProductReviews.jsx";
import { useCart } from "../context/CartContext.jsx";
import { WishlistService } from "../context/services.js";

function ProductDetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart, checkCart } = useCart();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [isInCart, setIsInCart] = useState(false);
    const [addingToCart, setAddingToCart] = useState(false);
    const [isInWishlist, setIsInWishlist] = useState(false);
    const [updatingWishlist, setUpdatingWishlist] = useState(false);

    const fetchProduct = async (productId) => {
        try {
            setLoading(true);
            setError(null);
            const response = await api.get(`/api/product-detail/${productId}/`);
            setProduct(response.data);

            // Check if product is in cart
            const inCart = await checkCart(productId);
            setIsInCart(inCart);

            // Check if product is in wishlist
            const wishlistData = await WishlistService.checkWishlist(productId);
            setIsInWishlist(wishlistData.is_in_wishlist);
        } catch (error) {
            console.error("All fetch attempts failed:", error);
            setError(error.response?.status === 404
                ? "Product not found"
                : "Failed to load product. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (id && !isNaN(parseInt(id))) {
            fetchProduct(id);
        } else {
            console.error("Invalid product ID:", id);
            setError("Invalid product ID");
            setLoading(false);
        }
    }, [id]);

    const handleAddToCart = async () => {
        try {
            setAddingToCart(true);
            await addToCart(id, quantity);
            setIsInCart(true);
            alert("Added to cart successfully!");
        } catch (error) {
            console.error("Error adding to cart:", error);
            alert("Failed to add to cart. Please try again.");
        } finally {
            setAddingToCart(false);
        }
    };

    const handleQuantityChange = (change) => {
        const newQuantity = quantity + change;
        if (newQuantity >= 1 && newQuantity <= (product?.stock_quantity || 10)) {
            setQuantity(newQuantity);
        }
    };

    const handleToggleWishlist = async () => {
        try {
            setUpdatingWishlist(true);
            if (isInWishlist) {
                await WishlistService.removeFromWishlist(id);
                setIsInWishlist(false);
                alert("Removed from wishlist!");
            } else {
                await WishlistService.addToWishlist(id);
                setIsInWishlist(true);
                alert("Added to wishlist!");
            }
        } catch (error) {
            console.error("Error updating wishlist:", error);
            alert("Failed to update wishlist. Please try again.");
        } finally {
            setUpdatingWishlist(false);
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-96">
                <LoadingSpinner />
            </div>
        );
    }
    const BASE_URL = import.meta.env.VITE_BASE_URL

    if (error) {
        return (
            <div className="max-w-7xl mx-auto px-4 py-20">
                <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
                    <h2 className="text-2xl font-bold text-red-600 mb-2">Error</h2>
                    <p className="text-gray-600">{error}</p>
                    <div className="flex gap-4 justify-center mt-4">
                        <button
                            onClick={() => fetchProduct(id)}
                            className="px-6 py-2 bg-green-700 text-white rounded-lg hover:bg-green-600"
                        >
                            Try Again
                        </button>
                        <button
                            onClick={() => navigate('/shop')}
                            className="px-6 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600"
                        >
                            Back to Shop
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="max-w-7xl mx-auto px-4 py-20 text-center">
                <h2 className="text-2xl font-bold text-gray-600">Product Not Found</h2>
                <p className="text-gray-500 mt-2">The product you're looking for doesn't exist or has been removed.</p>
                <button
                    onClick={() => navigate('/shop')}
                    className="mt-4 px-6 py-2 bg-green-700 text-white rounded-lg hover:bg-green-600"
                >
                    Browse Products
                </button>
            </div>
        );
    }

    return (
        <div>
            <Navbar />
            <div className="max-w-7xl mx-auto px-4 py-10">
                <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                    <div className="grid md:grid-cols-2 gap-8 p-6 md:p-8">
                        <div className="bg-gray-100 rounded-2xl h-96 flex items-center justify-center">
                            {product.image_url ? (
                                <img
                                    src={`${BASE_URL}${product.image_url}`}
                                    alt={product.name}
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <span className="text-8xl">📦</span>
                            )}
                        </div>

                        <div>
                            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                                {product.name}
                            </h1>

                            <div className="mb-4">
                                <span className="text-3xl font-bold text-green-700">
                                    ${parseFloat(product.price).toFixed(2)}
                                </span>
                                {product.old_price && (
                                    <span className="text-xl text-gray-400 line-through ml-3">
                                        ${parseFloat(product.old_price).toFixed(2)}
                                    </span>
                                )}
                            </div>

                            <p className="text-gray-600 mb-6">
                                {product.description || "No description available."}
                            </p>

                            {product.category && (
                                <div className="mb-4">
                                    <span className="text-sm text-gray-500">Category: </span>
                                    <span className="text-sm font-semibold text-green-700">
                                        {product.category.name || product.category}
                                    </span>
                                </div>
                            )}

                            {/* Stock Status */}
                            <div className="mb-4">
                                {product.stock_quantity > 0 ? (
                                    <span className="text-sm text-green-600 font-semibold">
                                        ✓ In Stock ({product.stock_quantity} available)
                                    </span>
                                ) : (
                                    <span className="text-sm text-red-600 font-semibold">
                                        ✗ Out of Stock
                                    </span>
                                )}
                            </div>

                            {/* Quantity Selector */}
                            {product.stock_quantity > 0 && (
                                <div className="mb-6">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Quantity
                                    </label>
                                    <div className="flex items-center gap-3">
                                        <button
                                            onClick={() => handleQuantityChange(-1)}
                                            disabled={quantity <= 1}
                                            className="w-10 h-10 rounded-lg border border-gray-300 flex items-center justify-center text-gray-600 hover:border-green-700 hover:text-green-700 transition-colors disabled:opacity-40 font-bold"
                                        >
                                            −
                                        </button>
                                        <span className="w-12 text-center text-lg font-semibold">
                                            {quantity}
                                        </span>
                                        <button
                                            onClick={() => handleQuantityChange(1)}
                                            disabled={quantity >= product.stock_quantity}
                                            className="w-10 h-10 rounded-lg border border-gray-300 flex items-center justify-center text-gray-600 hover:border-green-700 hover:text-green-700 transition-colors disabled:opacity-40 font-bold"
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* Action Buttons */}
                            <div className="flex gap-3 mb-6">
                                {product.stock_quantity > 0 ? (
                                    <>
                                        <button
                                            onClick={handleAddToCart}
                                            disabled={addingToCart}
                                            className="flex-1 bg-green-700 hover:bg-green-600 text-white font-semibold py-3 rounded-lg transition disabled:opacity-50"
                                        >
                                            {addingToCart ? "Adding..." : isInCart ? "Add More" : "Add to Cart"}
                                        </button>
                                        <button
                                            onClick={() => navigate('/cart')}
                                            className="px-6 py-3 border border-green-700 text-green-700 rounded-lg hover:bg-green-50 transition font-semibold"
                                        >
                                            View Cart
                                        </button>
                                        <button
                                            onClick={handleToggleWishlist}
                                            disabled={updatingWishlist}
                                            className={`px-4 py-3 rounded-lg transition font-semibold ${
                                                isInWishlist
                                                    ? 'bg-red-50 text-red-600 border border-red-200 hover:bg-red-100'
                                                    : 'bg-gray-50 text-gray-600 border border-gray-200 hover:bg-gray-100'
                                            }`}
                                        >
                                            {updatingWishlist ? (
                                                <span className="animate-pulse">...</span>
                                            ) : (
                                                <svg className="w-6 h-6" fill={isInWishlist ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                                </svg>
                                            )}
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <button
                                            disabled
                                            className="flex-1 bg-gray-400 text-white font-semibold py-3 rounded-lg cursor-not-allowed"
                                        >
                                            Out of Stock
                                        </button>
                                        <button
                                            onClick={handleToggleWishlist}
                                            disabled={updatingWishlist}
                                            className={`px-4 py-3 rounded-lg transition font-semibold ${
                                                isInWishlist
                                                    ? 'bg-red-50 text-red-600 border border-red-200 hover:bg-red-100'
                                                    : 'bg-gray-50 text-gray-600 border border-gray-200 hover:bg-gray-100'
                                            }`}
                                        >
                                            {updatingWishlist ? (
                                                <span className="animate-pulse">...</span>
                                            ) : (
                                                <svg className="w-6 h-6" fill={isInWishlist ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                                </svg>
                                            )}
                                        </button>
                                    </>
                                )}
                            </div>

                            {/* Product Rating */}
                            {product.rating && (
                                <div className="flex items-center gap-2 mb-4">
                                    <div className="flex">
                                        {[...Array(5)].map((_, i) => (
                                            <svg
                                                key={i}
                                                className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'text-amber-400 fill-current' : 'text-gray-300'}`}
                                                fill="currentColor"
                                                viewBox="0 0 20 20"
                                            >
                                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                            </svg>
                                        ))}
                                    </div>
                                    <span className="text-sm text-gray-600">{product.rating} out of 5</span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Product Reviews */}
                <div className="mt-8">
                    <ProductReviews productId={id} />
                </div>
            </div>
            <Footer />
        </div>
    );
}

export default ProductDetailPage;

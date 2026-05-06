// src/pages/WishlistPage.jsx
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/layout/Navbar.jsx";
import Footer from "../components/layout/Footer.jsx";
import { WishlistService } from "../context/services.js";
import { useCart } from "../context/CartContext.jsx";

export default function WishlistPage() {
  const { addToCart } = useCart();
  const [wishlist, setWishlist] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [removingItems, setRemovingItems] = useState(new Set());

  useEffect(() => {
    fetchWishlist();
  }, []);

  const fetchWishlist = async () => {
    try {
      setLoading(true);
      const wishlistData = await WishlistService.getWishlist();
      setWishlist(wishlistData);
      setError(null);
    } catch (err) {
      console.error("Error fetching wishlist:", err);
      setError("Failed to load wishlist. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async (productId, productName) => {
    try {
      await addToCart(productId, 1);
      alert(`${productName} added to cart!`);
    } catch (error) {
      console.error("Error adding to cart:", error);
      alert("Failed to add to cart. Please try again.");
    }
  };

  const handleRemoveFromWishlist = async (productId) => {
    if (!confirm("Remove this item from wishlist?")) {
      return;
    }

    try {
      setRemovingItems(prev => new Set([...prev, productId]));
      await WishlistService.removeFromWishlist(productId);
      await fetchWishlist();
      alert("Item removed from wishlist!");
    } catch (error) {
      console.error("Error removing from wishlist:", error);
      alert("Failed to remove item. Please try again.");
    } finally {
      setRemovingItems(prev => {
        const newSet = new Set(prev);
        newSet.delete(productId);
        return newSet;
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-stone-50">
        <Navbar />
        <div className="flex items-center justify-center h-96">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-700"></div>
        </div>
        <Footer />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-stone-50">
        <Navbar />
        <div className="max-w-7xl mx-auto px-6 py-20 text-center">
          <div className="text-6xl mb-4">❌</div>
          <h1 className="text-2xl font-semibold text-gray-900 mb-2">Error Loading Wishlist</h1>
          <p className="text-gray-500 mb-6">{error}</p>
          <button
            onClick={fetchWishlist}
            className="px-6 py-3 bg-green-700 text-white rounded-lg hover:bg-green-600 transition font-semibold"
          >
            Try Again
          </button>
        </div>
        <Footer />
      </div>
    );
  }

  const hasItems = wishlist?.items && wishlist.items.length > 0;

  if (!hasItems) {
    return (
      <div className="min-h-screen bg-stone-50">
        <Navbar />
        <div className="max-w-7xl mx-auto px-6 py-20 text-center">
          <div className="text-6xl mb-4">❤️</div>
          <h1 className="text-2xl font-semibold text-gray-900 mb-2">Your wishlist is empty</h1>
          <p className="text-gray-500 mb-6">Save items you love by clicking the heart icon on any product.</p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 bg-green-700 hover:bg-green-600 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
          >
            Browse Products
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const BASE_URL = import.meta.env.VITE_BASE_URL;

  return (
    <div className="min-h-screen bg-stone-50">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 py-10">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Wishlist</h1>
          <p className="text-gray-500">{wishlist.item_count} item{wishlist.item_count !== 1 ? 's' : ''} saved</p>
        </div>

        {/* Wishlist Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {wishlist.items.map((item) => {
            const product = item.product;
            const isRemoving = removingItems.has(product.id);

            return (
              <div key={item.id} className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-lg transition-all group">
                {/* Product Image */}
                <Link to={`/product-detail/${product.id}`} className="block relative">
                  <div className="h-48 bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center">
                    {product.image_url ? (
                      <img
                        src={`${BASE_URL}${product.image_url}`}
                        alt={product.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.style.display = 'none';
                          e.target.parentElement.innerHTML = '<span class="text-5xl">🛍️</span>';
                        }}
                      />
                    ) : (
                      <span className="text-5xl">🛍️</span>
                    )}
                  </div>

                  {/* Out of stock badge */}
                  {product.stock_quantity === 0 && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <span className="bg-gray-800 text-white text-xs font-semibold px-3 py-1 rounded-full">
                        Out of Stock
                      </span>
                    </div>
                  )}
                </Link>

                {/* Product Info */}
                <div className="p-4">
                  <Link to={`/product-detail/${product.id}`}>
                    <h3 className="text-sm font-semibold text-gray-900 mb-2 hover:text-green-700 transition-colors line-clamp-2">
                      {product.name}
                    </h3>
                  </Link>

                  {/* Price */}
                  <div className="mb-3">
                    {product.old_price && (
                      <span className="text-xs text-gray-400 line-through mr-1">
                        ${parseFloat(product.old_price).toFixed(2)}
                      </span>
                    )}
                    <span className="font-display text-lg font-semibold text-green-700">
                      ${parseFloat(product.price).toFixed(2)}
                    </span>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleAddToCart(product.id, product.name)}
                      disabled={product.stock_quantity === 0 || isRemoving}
                      className="flex-1 bg-green-700 hover:bg-green-600 text-white text-sm font-semibold py-2 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {product.stock_quantity === 0 ? 'Out of Stock' : 'Add to Cart'}
                    </button>
                    <button
                      onClick={() => handleRemoveFromWishlist(product.id)}
                      disabled={isRemoving}
                      className="w-10 h-10 border border-red-200 text-red-600 hover:bg-red-50 rounded-lg transition flex items-center justify-center disabled:opacity-50"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Continue Shopping */}
        <div className="mt-10 text-center">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-green-700 hover:text-green-600 font-semibold transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            Continue Shopping
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
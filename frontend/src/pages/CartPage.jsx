// src/pages/CartPage.jsx
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import Navbar from '../components/layout/Navbar.jsx';
import { useNavigate } from 'react-router-dom';
import Footer from '../components/layout/Footer.jsx';

export default function CartPage() {
  const { cart, cartCount, loading, removeFromCart, clearCart, refreshCart, updateQuantity } = useCart();
  const [updating, setUpdating] = useState(null);


  const navigate = useNavigate();

  useEffect(() => {
    console.log("Full cart object:", cart);
    console.log("Cart items:", cart?.items);
    if (cart?.items && cart.items.length > 0) {
      console.log("First item structure:", cart.items[0]);
    }
  }, [cart]);
  const handleRemoveItem = async (productId, productName) => {
    if (window.confirm(`Remove ${productName || 'this item'} from cart?`)) {
      await removeFromCart(productId);
    }
  };


  const handleClearCart = async () => {
    if (window.confirm('Clear entire cart?')) {
      await clearCart();
      await refreshCart();
    }
  };
  const handleUpdateQuantity = async (productId, currentQty, change) => {
    const newQty = currentQty + change;
    if (newQty < 1) {
      handleRemoveItem(productId);
      return;
    }
    try {
      setUpdating(productId);
      await updateQuantity(productId, newQty);
    } catch (err) {
      alert('Failed to update quantity.');
    } finally {
      setUpdating(null);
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

  // Check if cart has items
  const hasItems = cart?.items && cart.items.length > 0;

  if (!hasItems) {
    return (
      <div className="min-h-screen bg-stone-50">
        <Navbar />
        <div className="max-w-7xl mx-auto px-6 py-20 text-center">
          <div className="text-6xl mb-4">🛒</div>
          <h1 className="text-2xl font-semibold text-gray-900 mb-2">Your cart is empty</h1>
          <p className="text-gray-500 mb-6">Add some items to your cart to see them here</p>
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

  return (
    <div className="min-h-screen bg-stone-50">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 py-10">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">My Cart</h1>
            <p className="text-gray-500">{cartCount} item{cartCount !== 1 ? 's' : ''} in cart</p>
          </div>
          <button
            onClick={handleClearCart}
            className="text-red-600 hover:text-red-700 font-medium"
          >
            Clear All
          </button>
        </div>

        {/* Cart Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {cart.items.map((item) => {
            // Extract product data - handle different data structures
            const product = item.product || item;
            const productId = item.product_id || product?.id;
            const productName = product?.name || item.product_name || 'Product';
            const productPrice = product?.price || item.product_price || 0;
            const productOldPrice = product?.old_price || item.product_old_price || null;
            const BaseUrl = import.meta.env.VITE_BASE_URL;
            const productImage = product?.image_url
              ? `${BaseUrl}${product.image_url}`
              : item.product_image || null;
            const productInStock = product?.in_stock ?? item.product_in_stock ?? true;
            const productRating = product?.rating || item.product_rating || 0;
            const quantity = item.quantity || 1;

            return (
              <div key={item.id || productId} className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-lg transition-all group">
                {/* Product Image */}
                <Link to={`/product-detail/${productId}`} className="block relative">
                  <div className="h-48 bg-linear-to-br from-green-100 to-emerald-100 flex items-center justify-center">
                    {productImage ? (
                      <img
                        src={productImage}
                        alt={productName}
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
                  {!productInStock && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <span className="bg-gray-800 text-white text-xs font-semibold px-3 py-1 rounded-full">
                        Out of Stock
                      </span>
                    </div>
                  )}
                </Link>

                {/* Product Info */}
                <div className="p-4">
                  <Link to={`/product-detail/${productId}`}>
                    <h3 className="text-sm font-semibold text-gray-900 mb-2 hover:text-green-700 transition-colors line-clamp-2">
                      {productName}
                    </h3>
                  </Link>

                  {/* Rating */}
                  <div className="flex items-center gap-1.5 mb-3">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className={`w-3.5 h-3.5 ${i < Math.floor(productRating)
                            ? 'text-amber-400 fill-current'
                            : i < productRating
                              ? 'text-amber-400 fill-current opacity-50'
                              : 'text-gray-300'
                            }`}
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <span className="text-[10px] text-gray-400">
                      ({productRating})
                    </span>
                  </div>

                  {/* Price and Quantity */}
                  {/* Price and Quantity Controls */}
                  {/* Replace the old quantity display with this */}
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      {productOldPrice && (
                        <span className="text-xs text-gray-400 line-through mr-1">
                          ${parseFloat(productOldPrice).toFixed(2)}
                        </span>
                      )}
                      <span className="font-display text-lg font-semibold text-green-700">
                        ${parseFloat(productPrice).toFixed(2)}
                      </span>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleUpdateQuantity(productId, quantity, -1)}
                        disabled={updating === productId}
                        className="w-7 h-7 rounded-lg border border-gray-200 flex items-center justify-center text-gray-600 hover:border-green-700 hover:text-green-700 transition-colors disabled:opacity-40 font-bold"
                      >
                        −
                      </button>
                      <span className="w-6 text-center text-sm font-semibold text-gray-900">
                        {updating === productId ? '...' : quantity}
                      </span>
                      <button
                        onClick={() => handleUpdateQuantity(productId, quantity, 1)}
                        disabled={updating === productId}
                        className="w-7 h-7 rounded-lg border border-gray-200 flex items-center justify-center text-gray-600 hover:border-green-700 hover:text-green-700 transition-colors disabled:opacity-40 font-bold"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Remove button */}
                  <button
                    onClick={() => handleRemoveItem(productId, productName)}
                    className="w-full text-center text-sm text-red-600 hover:text-red-700 transition-colors py-2 border-t border-gray-100"
                  >
                    Remove
                  </button>
                </div>
              </div>
            );
          })}
        </div>
        <div className="mt-10 flex justify-end">
          <div className="bg-white rounded-2xl border border-gray-100 p-6 w-full max-w-sm">
            <div className="flex justify-between text-sm text-gray-500 mb-2">
              <span>Total Items</span>
              <span>{cart.total_items}</span>
            </div>
            <div className="flex justify-between font-bold text-gray-900 text-lg mb-6">
              <span>Total</span>
              <span className="text-green-700">${parseFloat(cart.total_price || 0).toFixed(2)}</span>
            </div>
            <button
              onClick={() => navigate("/checkout")}
              className="w-full bg-green-700 hover:bg-green-600 text-white font-bold py-4 rounded-xl transition-colors"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>

      </main>

      <Footer />
    </div>
  );
}
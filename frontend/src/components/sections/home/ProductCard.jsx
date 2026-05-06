// src/components/common/ProductCard.jsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../../../context/CartContext.jsx";
import { getAccessToken } from "../../../utils/auth.js";


function Stars({ count }) {
  const rating = parseFloat(count) || 0;
  const fullStars = Math.floor(rating);
  const emptyStars = 5 - fullStars;

  return (
    <span className="text-amber-400 text-xs">
      {"★".repeat(fullStars)}
    </span>
  );
}

export default function ProductCard({
  product,
  onAddToCart,
  onWishlist,
  showRating = true,
  showCategory = true
}) {
  const [added, setAdded] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const { addToCart } = useCart();
  const isAuthenticated = getAccessToken();
  const navigate = useNavigate();

  if (!product) return null;
  const handleAddToCart = async (e) => {


    e.preventDefault();
    e.stopPropagation();

    if (isAuthenticated != null) {
      console.log("Product object:", product);
      console.log("Product ID:", product.id);
      console.log("Product Name:", product.name);

      if (added) {
        console.log("Already adding, skipping...");
        return;
      }

      setAdded(true);

      try {
        console.log("Calling addToCart with:", product.id, 1);
        const result = await addToCart(product.id, 1);
        console.log("Add to cart result:", result);

        if (onAddToCart) {
          onAddToCart(product);
        }

        setTimeout(() => setAdded(false), 2000);
      } catch (error) {
        console.error("Failed to add to cart - Full error:", error);
        console.error("Error response:", error.response);
        console.error("Error data:", error.response?.data);
        alert(error.response?.data?.error || 'Failed to add to cart. Please try again.');
        setAdded(false); // Reset on error
      }
    } else {
      navigate('/login/')
    }
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
    if (onWishlist) {
      onWishlist(product);
    }
  };
  const getGradient = () => {
    if (product.category?.froms && product.category?.to) {
      return `bg-gradient-to-br ${product.category.froms} ${product.category.to}`;
    }
    return "bg-gradient-to-br from-gray-100 to-gray-200";
  };

  const getTag = () => {
    if (product.tags) return product.tags;
    if (product.category?.name) return product.category.name;
    return null;
  };

  const getTagBg = () => {
    return "bg-green-700";
  };
  const BaseUrl = import.meta.env.VITE_BASE_URL

  const imageUrl = `${BaseUrl}${product.image_url}`;

  return (
    <Link to={`/product-detail/${product.id}`} className="block group">
      <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-200 group">
        {/* Image area */}
        <div className={`relative h-44 ${getGradient()} flex items-center justify-center overflow-hidden`}>
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.parentElement.innerHTML = '<span class="text-5xl">📦</span>';
              }}
            />
          ) : (
            <span className="text-5xl group-hover:scale-110 transition-transform duration-300">
              📦
            </span>
          )}

          {/* Tag badge */}
          {getTag() && (
            <span className={`absolute top-2.5 left-2.5 ${getTagBg()} text-white text-[10px] font-semibold px-2.5 py-1 rounded-full z-10`}>
              {getTag()}
            </span>
          )}

          {/* Wishlist button */}
          <button
            onClick={handleWishlist}
            className="absolute top-2.5 right-2.5 bg-white/80 hover:bg-white rounded-full p-1.5 transition-colors z-10"
            aria-label="Add to wishlist"
          >
            <svg
              style={{ width: 13, height: 13 }}
              fill={isWishlisted ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
              className={isWishlisted ? "text-red-500" : "text-gray-400 hover:text-red-500"}
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>
        </div>

        {/* Product info */}
        <div className="p-4">
          {showCategory && product.category?.name && (
            <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-1">
              {product.category.name}
            </p>
          )}

          <p className="text-sm font-semibold text-gray-900 leading-snug mb-1.5 line-clamp-2">
            {product.name}
          </p>

          {/* Rating */}
          {showRating && product.rating && (
            <div className="flex items-center gap-1.5 mb-3">
              <Stars count={product.rating} />
              <span className="text-[10px] text-gray-400">
                ({product.reviews || 0} reviews)
              </span>
            </div>
          )}

          {/* Price + Add to cart - Desktop */}
          <div className="hidden sm:flex items-center justify-between">
            <div>
              {product.old_price && parseFloat(product.old_price) > 0 && (
                <span className="text-xs text-gray-400 line-through mr-1">
                  ${parseFloat(product.old_price).toFixed(2)}
                </span>
              )}
              <span className="font-display text-lg font-semibold text-green-700">
                ${parseFloat(product.price).toFixed(2)}
              </span>
            </div>
            <button
              onClick={handleAddToCart}
              aria-label="Add to cart"
              className={`w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm transition-all ${added ? "bg-amber-500 scale-90" : "bg-green-700 hover:bg-green-600"
                }`}
            >
              {added ? "✓" : "+"}
            </button>
          </div>

          {/* Price + Add to cart - Mobile */}
          <div className="flex sm:hidden flex-col gap-3">
            <div>
              {product.old_price && parseFloat(product.old_price) > 0 && (
                <span className="text-xs text-gray-400 line-through mr-1">
                  ${parseFloat(product.old_price).toFixed(2)}
                </span>
              )}
              <span className="font-display text-lg font-semibold text-green-700">
                ${parseFloat(product.price).toFixed(2)}
              </span>
            </div>
            <button
              onClick={handleAddToCart}
              className={`w-full py-2.5 rounded-lg flex items-center justify-center text-white font-bold text-sm transition-all ${added ? "bg-amber-500" : "bg-green-700 hover:bg-green-600"
                }`}
            >
              {added ? "✓ Added to Cart" : "Add to Cart"}
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}

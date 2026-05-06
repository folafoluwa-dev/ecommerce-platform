import { useEffect, useState } from "react";
import api from "../../../api.js";
import SectionHeader from "./SectionHeader.jsx";
import ProductCard from "./ProductCard.jsx"; // Import the ProductCard component
import { getAccessToken } from "../../../utils/auth.js";
import { useNavigate } from "react-router-dom";

function Stars({ count }) {
  const rating = parseFloat(count) || 0;
  return (
    <span className="text-amber-400 text-xs">
      {"★".repeat(Math.floor(rating))}{"☆".repeat(5 - Math.floor(rating))}
    </span>
  );
}

export default function FeaturedProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const isAuthenticated = getAccessToken;
  const navigate = useNavigate();

  const get_product = async () => {

    try {
      setLoading(true);
      const response = await api.get('/api/product-list/');
      setProducts(response.data);
      setError(null);
    } catch (err) {
      setError(err.message || "Failed to load products");
    } finally {
      setLoading(false);
    }

  };

  useEffect(() => {
    get_product();
  }, []);

  const handleAddToCart = async (product) => {
    if (isAuthenticated != null) {
      try {
        console.log("Adding to cart:", product);
        alert(`Added ${product.name} to cart!`);
      } catch (err) {
        console.error("Error adding to cart:", err);
      }
    } else {
      navigate('/login')
    }
  };

  const handleWishlist = async (product) => {
    try {
      console.log("Adding to wishlist:", product);
      alert(`Added ${product.name} to wishlist!`);
    } catch (err) {
      console.error("Error adding to wishlist:", err);
    }
  };

  if (loading) {
    return (
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden border border-gray-100 animate-pulse">
                <div className="h-44 bg-gray-200"></div>
                <div className="p-4">
                  <div className="h-3 bg-gray-200 rounded mb-2 w-1/2"></div>
                  <div className="h-4 bg-gray-200 rounded mb-2 w-3/4"></div>
                  <div className="h-3 bg-gray-200 rounded mb-3 w-1/2"></div>
                  <div className="h-6 bg-gray-200 rounded w-1/3"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <p className="text-red-600 mb-4">Error: {error}</p>
            <button
              onClick={get_product}
              className="px-4 py-2 bg-green-700 text-white rounded-lg hover:bg-green-600"
            >
              Try Again
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-9">
          <SectionHeader
            tag="Our Products"
            title={
              <>Featured <em className="text-green-700 italic">Bestsellers</em></>
            }
            sub="Hand-selected quality products loved by customers worldwide"
          />
          <a href="/shop"
            className="hidden sm:inline-flex text-sm text-green-700 font-medium hover:underline underline-offset-4 mb-9">
            View all products →
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              variant="default"
              showRating={true}
              showCategory={true}
              onAddToCart={handleAddToCart}
              onWishlist={handleWishlist}
            />
          ))}
        </div>

        {/* Show message if no products */}
        {products.length === 0 && !loading && (
          <div className="text-center py-12">
            <p className="text-gray-500">No products found.</p>
          </div>
        )}
      </div>
    </section>
  );
}

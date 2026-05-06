// src/components/categories/CategoriesPage.jsx
import { useEffect, useState } from "react";
import api from "../api.js";
import CategoryHeader from "../components/sections/categories/CategoryHeader.jsx";
import CategoryGrid from "../components/sections/categories/CategoryGrid.jsx";
import LoadingSpinner from "../components/sections/categories/common/LoadingSpinner.jsx";
import Navbar from "../components/layout/Navbar.jsx";
import Footer from "../components/layout/Footer.jsx";

export default function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch categories from API
  const fetchCategories = async () => {
    try {
      setLoading(true);
      setError(null);

      // Adjust this endpoint based on your Django URL
      const response = await api.get('/api/category-list/'); // or '/api/categories/'

      console.log("Categories fetched:", response.data);
      setCategories(response.data);

    } catch (err) {
      console.error("Error fetching categories:", err);
      setError(err.response?.data?.message || err.message || "Failed to load categories");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="h-40 bg-gray-200 rounded-3xl animate-pulse mb-10"></div>
          <LoadingSpinner size="large" />
        </div>
      </div>
    );
  }


  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 py-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
            <svg className="w-12 h-12 text-red-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Failed to Load Categories</h3>
            <p className="text-gray-600 mb-4">{error}</p>
            <button
              onClick={fetchCategories}
              className="px-4 py-2 bg-green-700 text-white rounded-lg hover:bg-green-600 transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Navbar />

      <div className="min-h-screen bg-gray-50 py-10">
        <div className="max-w-7xl mx-auto px-4">

          {/* Header */}
          <CategoryHeader
            title="Shop by Category"
            description="Explore our wide range of products organized by category. Find quality ingredients for your kitchen."
            backgroundImage="/images/categories-bg.jpg" // optional
          />

          {/* Categories Grid */}
          <CategoryGrid categories={categories} />

          {/* Optional: Show total count */}
          {categories.length > 0 && (
            <div className="text-center mt-10 text-sm text-gray-500">
              Showing {categories.length} categories
            </div>
          )}

        </div>
      </div>
      <Footer />
    </div>
  );
}

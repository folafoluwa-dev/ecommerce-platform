// src/components/categories/CategoryCard.jsx
import { Link } from "react-router-dom";

export default function CategoryCard({ category }) {
  // Get gradient colors (from your Django data)
  const gradientClass = category.froms && category.to 
    ? `bg-gradient-to-br ${category.froms} ${category.to}`
    : "bg-gradient-to-br from-gray-100 to-gray-200";
    const BaseUrl = import.meta.env.VITE_BASE_URL
  return (
    <Link to={`/shop/${category.slug}`} className="block group">
      <div className={`${gradientClass} rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1`}>
        
        {/* Image Container */}
        <div className="relative h-48 overflow-hidden">
          {category.display ? (
            <img 
              src={`${BaseUrl}${category.display}`} 
              alt={category.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <span className="text-6xl">📁</span>
            </div>
          )}
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-all duration-300"></div>
          
          {/* Category Name Badge */}
          <div className="absolute bottom-4 left-4 right-4">
            <h3 className="text-white text-xl font-bold mb-1">{category.name}</h3>
            <p className="text-white/90 text-sm">
              {category.count || 0} products
            </p>
          </div>
        </div>
        
        {/* Optional: Show count on hover */}
        <div className="px-4 py-3 bg-white">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Shop Now</span>
            <svg className="w-4 h-4 text-green-700 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>
    </Link>
  );
}
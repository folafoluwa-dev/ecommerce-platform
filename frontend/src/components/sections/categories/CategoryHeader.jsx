// src/components/categories/CategoryHeader.jsx
export default function CategoryHeader({ title, description, backgroundImage }) {
  return (
    <div className="relative bg-linear-to-r from-green-900 to-green-700 rounded-3xl overflow-hidden mb-10">
      {/* Background Image (optional) */}
      {backgroundImage && (
        <div className="absolute inset-0 opacity-20">
          <img src={backgroundImage} alt="" className="w-full h-full object-cover" />
        </div>
      )}
      
      {/* Content */}
      <div className="relative px-6 py-12 md:py-16 text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
          {title || "Shop by Category"}
        </h1>
        <p className="text-green-100 text-sm md:text-base max-w-2xl mx-auto">
          {description || "Browse our products by category. Find exactly what you're looking for."}
        </p>
        
        {/* Optional: Breadcrumbs */}
        <div className="flex justify-center gap-2 mt-4 text-sm text-green-200">
          <a href="/" className="hover:text-white transition-colors">Home</a>
          <span>/</span>
          <span className="text-white">Categories</span>
        </div>
      </div>
    </div>
  );
}
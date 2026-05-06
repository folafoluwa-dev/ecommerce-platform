// src/components/blog/BlogCategories.jsx
export default function BlogCategories({ selectedCategory, setSelectedCategory, categoryCounts }) {
  const categories = [
    { id: "all", name: "All Posts", icon: "📚" },
    { id: "Recipes", name: "Recipes", icon: "👩🏾‍🍳" },
    { id: "Health & Wellness", name: "Health & Wellness", icon: "💪" },
    { id: "Business", name: "Business", icon: "💼" },
    { id: "Food Culture", name: "Food Culture", icon: "🌍" },
    { id: "Culture", name: "Culture", icon: "🎭" },
    { id: "Kitchen Tips", name: "Kitchen Tips", icon: "🔪" },
    { id: "Sustainability", name: "Sustainability", icon: "🌱" },
    { id: "Holiday Special", name: "Holiday Special", icon: "🎉" }
  ];
  
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <h3 className="text-lg font-bold mb-4">Categories</h3>
      <div className="space-y-2">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id === "all" ? "all" : category.name)}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-lg transition-colors ${
              selectedCategory === (category.id === "all" ? "all" : category.name)
                ? "bg-green-50 text-green-700 font-semibold"
                : "hover:bg-gray-50 text-gray-700"
            }`}
          >
            <span className="flex items-center gap-2">
              <span>{category.icon}</span>
              <span>{category.name}</span>
            </span>
            <span className="text-sm text-gray-500">
              {category.id === "all" 
                ? Object.values(categoryCounts).reduce((a, b) => a + b, 0)
                : categoryCounts[category.name] || 0}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
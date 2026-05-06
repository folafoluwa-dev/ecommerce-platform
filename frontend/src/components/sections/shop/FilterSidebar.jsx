// Update the props and category section
export default function FilterSidebar({ filters, onFilterChange, onReset, categories = [] }) {
  const { category = "all", maxPrice = 500, minRating = 0, inStockOnly = false } = filters;

  // Use dynamic categories from API or fallback to static
  const categoryList = categories.length > 0 ? categories : SHOP_CATEGORIES;

  return (
    <aside className="w-full">
      {/* Header + reset */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-semibold text-gray-900">Filters</h2>
        <button
          onClick={onReset}
          className="text-xs text-green-700 hover:underline underline-offset-2">
          Reset all
        </button>
      </div>

      {/* Category Filter */}
      <FilterGroup title="Category">
        <div className="space-y-1">
          {/* Add "All" category option */}
          <button
            onClick={() => onFilterChange("category", "all")}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm transition-colors ${
              category === "all"
                ? "bg-green-700 text-white font-medium"
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            <span>All Products</span>
            <span className={`text-xs ${category === "all" ? "text-white/70" : "text-gray-400"}`}>
              {/* You can add total count here */}
            </span>
          </button>
          
          {categoryList.map((cat) => (
            <button
              key={cat.id || cat.value}
              onClick={() => onFilterChange("category", cat.id || cat.value)}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm transition-colors ${
                category === (cat.id || cat.value)
                  ? "bg-green-700 text-white font-medium"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              <span>{cat.label || cat.name}</span>
              <span className={`text-xs ${category === (cat.id || cat.value) ? "text-white/70" : "text-gray-400"}`}>
                {cat.count || cat.product_count || ""}
              </span>
            </button>
          ))}
        </div>
      </FilterGroup>

      {/* Rest of your filter groups remain the same */}
      {/* Price range, Rating, Availability sections unchanged */}
    </aside>
  );
}
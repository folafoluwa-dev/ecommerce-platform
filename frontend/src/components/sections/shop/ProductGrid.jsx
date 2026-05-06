// src/components/sections/shop/ProductGrid.jsx
// ──────────────────────────────────────────────────────────────
// WHAT IT DOES:
//   Renders filtered + sorted products in either grid or list view.
//   ProductCard handles a single product. ProductGrid maps over them.
//   Out-of-stock products show a dimmed "Notify Me" state instead of Add to Cart.
//
// WHY IT MATTERS:
//   This is THE core revenue component. Every design decision here
//   affects conversion: image quality, price visibility, CTA placement,
//   rating display, and out-of-stock handling all matter.
//
// PROPS (ProductGrid):
//   products    — filtered & sorted array from ShopPage state
//   viewMode    — "grid" | "list"
//   onAddToCart — (product) => void
//
// BACKEND: products come from ShopPage which fetches /api/products
// ──────────────────────────────────────────────────────────────

import { useState } from "react";
import { Stars } from "../../ui/index.jsx";

// ── Single product card — GRID view ───────────────────────────
function ProductCardGrid({ product, onAddToCart }) {
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    if (!product.inStock) return;
    setAdded(true);
    onAddToCart?.(product);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <div className={`bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-200 group ${!product.inStock ? "opacity-70" : ""}`}>

      {/* Image / emoji area */}
      <div className={`relative h-44 bg-linear-to-br ${product.from} ${product.to} flex items-center justify-center`}>
        <span className="text-5xl group-hover:scale-110 transition-transform duration-300">
          {product.emoji}
        </span>

        {/* Tag badge */}
        <span className={`absolute top-2.5 left-2.5 ${product.tagBg} text-white text-[10px] font-semibold px-2.5 py-1 rounded-full`}>
          {product.tag}
        </span>

        {/* Out of stock overlay */}
        {!product.inStock && (
          <div className="absolute inset-0 bg-white/50 flex items-center justify-center">
            <span className="bg-gray-800 text-white text-xs font-semibold px-3 py-1 rounded-full">
              Out of Stock
            </span>
          </div>
        )}

        {/* Wishlist */}
        <button className="absolute top-2.5 right-2.5 bg-white/80 hover:bg-white rounded-full p-1.5 text-gray-400 hover:text-red-500 transition-colors" aria-label="Wishlist">
          <svg style={{ width: 13, height: 13 }} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>
      </div>

      {/* Info */}
      <div className="p-4">
        <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-1">
          {product.category}
        </p>
        <p className="text-sm font-semibold text-gray-900 leading-snug mb-1">
          {product.name}
        </p>
        <p className="text-[11px] text-gray-400 mb-2">{product.weight}</p>

        <div className="flex items-center gap-1.5 mb-3">
          <Stars count={product.rating} />
          <span className="text-[10px] text-gray-400">({product.reviews})</span>
        </div>

        <div className="flex items-center justify-between">
          <div>
            {product.oldPrice && (
              <span className="text-xs text-gray-400 line-through mr-1">
                ${product.oldPrice.toFixed(2)}
              </span>
            )}
            <span className="font-display text-lg font-semibold text-green-700">
              ${product.price.toFixed(2)}
            </span>
          </div>

          {product.inStock ? (
            <button onClick={handleAdd} aria-label="Add to cart"
              className={`w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm transition-all ${added ? "bg-amber-500 scale-90" : "bg-green-700 hover:bg-green-600"}`}>
              {added ? "✓" : "+"}
            </button>
          ) : (
            <button className="text-[10px] text-gray-500 border border-gray-200 rounded-lg px-2 py-1 hover:border-green-500 hover:text-green-700 transition-colors">
              Notify
            </button>
          )}
        </div>
      </div>

    </div>
  );
}

// ── Single product card — LIST view ───────────────────────────
function ProductCardList({ product, onAddToCart }) {
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    if (!product.inStock) return;
    setAdded(true);
    onAddToCart?.(product);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <div className={`bg-white rounded-2xl border border-gray-100 hover:shadow-md transition-all flex gap-4 overflow-hidden ${!product.inStock ? "opacity-70" : ""}`}>

      {/* Image */}
      <div className={`shrink-0 w-28 h-28 bg-linear-to-br ${product.from} ${product.to} flex items-center justify-center`}>
        <span className="text-3xl">{product.emoji}</span>
      </div>

      {/* Info */}
      <div className="flex-1 py-4 pr-4 flex items-center justify-between gap-4">
        <div className="flex-1 min-w-0">
          <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-0.5">
            {product.category} · {product.weight}
          </p>
          <p className="text-sm font-semibold text-gray-900 truncate">{product.name}</p>
          <div className="flex items-center gap-1.5 mt-1">
            <Stars count={product.rating} />
            <span className="text-[10px] text-gray-400">({product.reviews})</span>
          </div>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <div className="text-right">
            {product.oldPrice && (
              <p className="text-xs text-gray-400 line-through">${product.oldPrice.toFixed(2)}</p>
            )}
            <p className="font-display text-lg font-semibold text-green-700">
              ${product.price.toFixed(2)}
            </p>
          </div>

          {product.inStock ? (
            <button onClick={handleAdd} aria-label="Add to cart"
              className={`px-4 py-2 rounded-xl text-white text-xs font-semibold transition-all ${added ? "bg-amber-500" : "bg-green-700 hover:bg-green-600"}`}>
              {added ? "Added ✓" : "Add to Cart"}
            </button>
          ) : (
            <button className="px-4 py-2 rounded-xl text-xs text-gray-500 border border-gray-200 hover:border-green-500 hover:text-green-700 transition-colors">
              Notify Me
            </button>
          )}
        </div>
      </div>

    </div>
  );
}

// ── Empty state ────────────────────────────────────────────────
function EmptyState({ onReset }) {
  return (
    <div className="text-center py-20">
      <p className="text-4xl mb-4">🔍</p>
      <p className="font-semibold text-gray-800 mb-1">No products match your filters</p>
      <p className="text-sm text-gray-500 mb-5">Try adjusting the category, price, or rating filters.</p>
      <button onClick={onReset}
        className="bg-green-700 hover:bg-green-600 text-white text-sm font-semibold rounded-full px-6 py-2.5 transition-colors">
        Reset Filters
      </button>
    </div>
  );
}

// ── Main grid ─────────────────────────────────────────────────
export default function ProductGrid({ products, viewMode = "grid", onAddToCart, onResetFilters }) {
  if (!products.length) return <EmptyState onReset={onResetFilters} />;

  if (viewMode === "list") {
    return (
      <div className="flex flex-col gap-3">
        {products.map(p => (
          <ProductCardList key={p.id} product={p} onAddToCart={onAddToCart} />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
      {products.map(p => (
        <ProductCardGrid key={p.id} product={p} onAddToCart={onAddToCart} />
      ))}
    </div>
  );
}

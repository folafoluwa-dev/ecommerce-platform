// src/components/sections/shop/SortBar.jsx
// ──────────────────────────────────────────────────────────────
// WHAT IT DOES:
//   A thin bar above the product grid showing:
//   - Result count ("Showing 14 products")
//   - Sort dropdown (Featured, Price asc/desc, Rating, Newest)
//   - Grid/List view toggle (grid is default)
//
// WHY IT MATTERS:
//   Users need to feel in control of what they're browsing.
//   "Showing X products" manages expectations.
//   Sort order directly impacts what gets purchased — "Top Rated"
//   and "Bestseller" sorts drive higher-confidence purchases.
//
// PROPS:
//   count       — number of products currently showing
//   sortValue   — current sort key
//   onSort      — (value) => void
//   viewMode    — "grid" | "list"
//   onViewMode  — (mode) => void
//
// BACKEND: sort logic runs client-side; for large catalogues move to
//   GET /api/products?sort=price-asc&category=...
// ──────────────────────────────────────────────────────────────

import { SORT_OPTIONS } from "../../../data/data.js";

export default function SortBar({ count, sortValue, onSort, viewMode, onViewMode }) {
  return (
    <div className="flex items-center justify-between gap-4 pb-5 mb-2 border-b border-gray-100">

      {/* Result count */}
      <p className="text-sm text-gray-500">
        Showing <strong className="text-gray-800">{count}</strong> products
      </p>

      <div className="flex items-center gap-3">

        {/* Sort dropdown */}
        <select
          value={sortValue}
          onChange={e => onSort(e.target.value)}
          className="text-sm border border-gray-200 rounded-xl px-3 py-2 text-gray-700 bg-white outline-none focus:border-green-500 cursor-pointer"
        >
          {SORT_OPTIONS.map(({ value, label }) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>

        {/* View mode toggle */}
        <div className="flex items-center gap-1 bg-gray-100 rounded-xl p-1">
          {/* Grid view */}
          <button
            onClick={() => onViewMode("grid")}
            className={`p-1.5 rounded-lg transition-colors ${viewMode === "grid" ? "bg-white shadow-sm" : "text-gray-400 hover:text-gray-600"}`}
            aria-label="Grid view"
          >
            <svg style={{ width: 16, height: 16 }} fill="currentColor" viewBox="0 0 16 16">
              <rect x="0" y="0" width="7" height="7" rx="1" />
              <rect x="9" y="0" width="7" height="7" rx="1" />
              <rect x="0" y="9" width="7" height="7" rx="1" />
              <rect x="9" y="9" width="7" height="7" rx="1" />
            </svg>
          </button>
          {/* List view */}
          <button
            onClick={() => onViewMode("list")}
            className={`p-1.5 rounded-lg transition-colors ${viewMode === "list" ? "bg-white shadow-sm" : "text-gray-400 hover:text-gray-600"}`}
            aria-label="List view"
          >
            <svg style={{ width: 16, height: 16 }} fill="currentColor" viewBox="0 0 16 16">
              <rect x="0" y="0" width="16" height="3.5" rx="1" />
              <rect x="0" y="6.25" width="16" height="3.5" rx="1" />
              <rect x="0" y="12.5" width="16" height="3.5" rx="1" />
            </svg>
          </button>
        </div>

      </div>
    </div>
  );
}
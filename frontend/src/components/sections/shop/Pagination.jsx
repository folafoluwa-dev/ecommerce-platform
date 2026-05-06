// src/components/sections/shop/Pagination.jsx
// ──────────────────────────────────────────────────────────────
// WHAT IT DOES:
//   Page navigation at the bottom of the product grid.
//   Shows: Prev button, page numbers, Next button.
//   Active page is highlighted in green.
//
// WHY IT MATTERS:
//   As the catalogue grows past 20 products, pagination prevents
//   infinite scroll performance issues and keeps page loads fast.
//   For now with 18 products it shows "1 of 1" but is ready to scale.
//
// PROPS:
//   currentPage  — active page number (1-indexed)
//   totalPages   — total number of pages
//   onPageChange — (page) => void
//
// BACKEND: when paginating server-side, also pass perPage to
//   GET /api/products?page=2&perPage=12&category=...
// ──────────────────────────────────────────────────────────────

export default function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex items-center justify-center gap-2 mt-12">

      {/* Prev */}
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-gray-200 text-sm text-gray-600 hover:border-green-500 hover:text-green-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
      >
        ← Prev
      </button>

      {/* Page numbers */}
      <div className="flex items-center gap-1">
        {pages.map(page => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`w-9 h-9 rounded-xl text-sm font-medium transition-colors ${
              page === currentPage
                ? "bg-green-700 text-white"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            {page}
          </button>
        ))}
      </div>

      {/* Next */}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-gray-200 text-sm text-gray-600 hover:border-green-500 hover:text-green-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
      >
        Next →
      </button>

    </div>
  );
}
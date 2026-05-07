// src/components/sections/Categories.jsx
// ─────────────────────────────────────────
// Visual category grid. Lets users self-navigate to a product type fast.
// Wide cards (col-span-2) are used for high-volume categories.
//
// BACKEND: replace CATEGORIES with fetch from /api/categories
//   each item: { id, emoji, name, count, href, from, to, wide }


import SectionHeader from "../home/SectionHeader.jsx";
import api from "../../../api.js"
import { useEffect, useState } from "react";



export default function Categories() {
  const BaseUrl = import.meta.env.VITE_BASE_URL
  const [categories, setCategories] = useState([])

  const fetchCategories = async () => {
    try {
      const response = await api.get('/api/category-list/')
      setCategories(Array.isArray(response.data) ? response.data : response.data.results ?? [])
    } catch {
      return "somthing went wrong"
    }
  }

  useEffect(() => {
    fetchCategories()
  }, [])

  return (
    <section className="py-16 px-6 max-w-7xl mx-auto">
      <SectionHeader
        tag="Browse by Type"
        title={
          <>Shop by <em className="text-green-700 not-italic">Category</em></>
        }
        sub="Find exactly what you need from our range of authentic Nigerian foodstuffs"
      />

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {categories.map((category) => (
          <a
            key={category.id}
            href={category.href}
            className={`relative rounded-2xl overflow-hidden group border border-gray-100 hover:-translate-y-1 transition-transform duration-200 min-h-37.5 flex items-end ${category.wide ? "col-span-2" : ""}`}
          >
            {/* Gradient background with emoji */}
            <div className={`absolute inset-0 bg-linear-to-br ${category.from} ${category.to} flex items-center justify-center`}>
              <span className="text-6xl opacity-80 group-hover:scale-110 transition-transform duration-300">
                <img src={`${BaseUrl}${category.display}`} alt={category.name} className="w-full h-full" />
              </span>
            </div>

            {/* Label at bottom */}
            <div className="relative z-10 w-full px-4 py-3 bg-linear-to-t from-black/40 to-transparent">
              <p className="text-white text-sm font-semibold">{category.name}</p>
              <p className="text-white/60 text-xs">{category.count} products</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

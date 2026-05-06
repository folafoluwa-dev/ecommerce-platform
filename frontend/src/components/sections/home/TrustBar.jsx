// src/components/sections/TrustBar.jsx
// ──────────────────────────────────────
// Four trust signals displayed right below the hero.
// Answers silent buyer questions: shipping? safe? certified? returns?
//
// BACKEND: swap TRUST_ITEMS import for /api/trust-signals

import { TRUST_ITEMS } from "../../../data/data.js";

export default function TrustBar({ items = TRUST_ITEMS }) {
  return (
    <div className="bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto flex flex-wrap justify-center divide-x divide-gray-100">
        {items.map(({ icon, title, sub }) => (
          <div key={title} className="flex items-center gap-3 px-8 py-5">
            <div className="w-9 h-9 rounded-xl bg-green-50 flex items-center justify-center text-lg shrink-0">
              {icon}
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-800">{title}</p>
              <p className="text-xs text-gray-400">{sub}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
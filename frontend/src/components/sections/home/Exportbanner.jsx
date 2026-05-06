// src/components/sections/ExportBanner.jsx
// ──────────────────────────────────────────
// Dark full-width banner targeting B2B buyers.
// Restaurants, African grocery stores, distributors.
// This section is where high-value bulk orders come from.
//
// BACKEND: content is mostly static; CTA routes to /export form

import { EXPORT_FEATURES, EXPORT_STATS } from "../../../data/data.js";

export default function ExportBanner({
  features = EXPORT_FEATURES,
  stats = EXPORT_STATS,
}) {
  return (
    <section className="bg-gray-950 py-16 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* Left: value proposition */}
        <div>
          <p className="text-xs font-semibold text-amber-400 uppercase tracking-widest mb-3">
            For Businesses & Distributors
          </p>
          <h2 className="font-display text-4xl text-white font-semibold leading-tight mb-4">
            Need <em className="text-amber-400 not-italic">Bulk Export</em><br />
            Supply? We've Got You.
          </h2>
          <p className="text-white/55 text-sm leading-relaxed mb-6">
            Whether you're running an African grocery store in London, a restaurant in New York,
            or a supermarket chain in Canada — we handle bulk sourcing, export logistics,
            customs documentation, and custom labeling end-to-end.
          </p>

          {/* Feature checklist */}
          <div className="grid grid-cols-2 gap-y-3 gap-x-6 mb-8">
            {features.map(f => (
              <div key={f} className="flex items-center gap-2 text-white/65 text-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                {f}
              </div>
            ))}
          </div>

          <a href="/export"
            className="inline-block bg-amber-500 hover:bg-amber-400 text-amber-950 font-semibold text-sm rounded-full px-7 py-3 transition-colors">
            Request Export Quote
          </a>
        </div>

        {/* Right: stat cards */}
        <div className="grid grid-cols-2 gap-4">
          {stats.map(({ num, label }) => (
            <div key={label} className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <p className="font-display text-3xl text-amber-400 font-semibold">{num}</p>
              <p className="text-white/45 text-xs mt-1.5 leading-snug">{label}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
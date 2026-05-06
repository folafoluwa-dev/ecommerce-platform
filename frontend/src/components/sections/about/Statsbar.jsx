// src/components/sections/about/StatsBar.jsx
// ──────────────────────────────────────────────────────────────
// WHAT IT DOES:
//   A dark full-width band displaying four key business metrics.
//   Creates a visual "pause moment" between story sections.
//
// WHY IT MATTERS:
//   Numbers are credibility. After reading the origin story, buyers
//   need hard evidence that this is a real, scaled business.
//   "30+ countries" and "5,000+ customers" do that job fast.
//
// BACKEND: GET /api/about/stats → [{ number, label }]
// ──────────────────────────────────────────────────────────────

import { ABOUT_STATS } from "../../../data/data.js";

export default function StatsBar({ stats = ABOUT_STATS }) {
  return (
    <section className="bg-gray-950 py-16 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-xs font-semibold text-amber-400 uppercase tracking-widest mb-2">
            By the Numbers
          </p>
          <h2 className="font-display text-3xl text-white font-semibold">
            The Scale of Our <em className="text-amber-400 not-italic">Impact</em>
          </h2>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map(({ number, label }) => (
            <div key={label}
              className="bg-white/5 border border-white/10 rounded-2xl p-8 text-center hover:bg-white/8 transition-colors">
              <p className="font-display text-5xl font-semibold text-amber-400 mb-2">
                {number}
              </p>
              <p className="text-white/50 text-sm leading-snug">{label}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
// src/components/sections/about/OurValues.jsx
// ──────────────────────────────────────────────────────────────
// WHAT IT DOES:
//   Four value cards explaining the principles the company operates by.
//   Alternating layout: text-left on even, text-right on odd gives it
//   an editorial magazine feel rather than a boring grid.
//
// WHY IT MATTERS:
//   Values aren't just marketing fluff here — they directly address
//   buyer concerns: "Is the food real?", "Is it safe?", "Do they care?"
//   Each value answers one of those questions concretely.
//
// BACKEND: GET /api/about/values → [{ id, icon, title, text }]
// ──────────────────────────────────────────────────────────────

import { OUR_VALUES } from "../../../data/data.js";
import { SectionHeader } from "../../ui/index.jsx";

export default function OurValues({ values = OUR_VALUES }) {
  return (
    <section className="py-20 px-6 bg-stone-50">
      <div className="max-w-7xl mx-auto">

        <SectionHeader
          tag="What We Stand For"
          title={<>Our Core <em className="text-green-700 italic">Values</em></>}
          sub="Four principles that guide every decision we make — from sourcing to shipping."
        />

        {/* Values in a 2x2 grid with accent borders */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {values.map(({ id, icon, title, text }, i) => (
            <div key={id}
              className={`bg-white rounded-2xl p-8 border border-gray-100 hover:shadow-lg transition-shadow group relative overflow-hidden`}>

              {/* Large faded number watermark */}
              <span className="absolute top-4 right-6 font-display text-7xl font-semibold text-gray-50 select-none pointer-events-none leading-none">
                {String(i + 1).padStart(2, "0")}
              </span>

              {/* Icon */}
              <div className="w-14 h-14 bg-green-50 rounded-2xl flex items-center justify-center text-2xl mb-5 group-hover:bg-green-100 transition-colors">
                {icon}
              </div>

              {/* Content */}
              <h3 className="font-display text-xl font-semibold text-gray-900 mb-3">{title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{text}</p>

              {/* Bottom accent line */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-linear-to-r from-green-500 to-amber-400 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

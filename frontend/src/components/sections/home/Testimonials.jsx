// src/components/sections/Testimonials.jsx
// ──────────────────────────────────────────
// Social proof from diaspora customers on a dark green background.
// Real names + locations build trust with the target audience.
//
// BACKEND: fetch from /api/testimonials?featured=true
//   each item: { id, name, location, initials, avatarBg, stars, text }

import { TESTIMONIALS } from "../../../data/data.js";

export default function Testimonials({ testimonials = TESTIMONIALS }) {
  return (
    <section className="py-16 px-6 bg-green-900">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-10">
          <p className="text-xs font-semibold text-amber-400 uppercase tracking-widest mb-2">
            Customer Stories
          </p>
          <h2 className="font-display text-3xl text-white font-semibold">
            Loved by the <em className="text-amber-400 not-italic">Diaspora</em>
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map(({ id, name, location, initials, avatarBg, stars, text }) => (
            <div key={id} className="bg-white/8 border border-white/10 rounded-2xl p-6">

              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: stars }).map((_, i) => (
                  <span key={i} className="text-amber-400 text-sm">★</span>
                ))}
              </div>

              {/* Review text */}
              <p className="text-white/80 text-sm leading-relaxed italic mb-5">
                "{text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-full ${avatarBg} flex items-center justify-center text-xs font-semibold shrink-0`}>
                  {initials}
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">{name}</p>
                  <p className="text-white/40 text-xs">{location}</p>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
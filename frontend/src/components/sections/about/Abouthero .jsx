// src/components/sections/about/AboutHero.jsx
// ──────────────────────────────────────────────────────────────
// WHAT IT DOES:
//   The first thing a visitor sees on the About page.
//   Sets the emotional tone — who we are, why we exist, what drives us.
//   Uses a split layout: big bold statement left, visual accent right.
//
// WHY IT MATTERS:
//   About pages are trust-builders. Buyers want to know there's a real
//   team behind the brand before committing to a purchase — especially
//   for food exports where quality and authenticity matter deeply.
//
// BACKEND: content is static / CMS-driven
// ──────────────────────────────────────────────────────────────

import { Breadcrumb } from "../../ui/index.jsx";

export default function AboutHero() {
  return (
    <section className="bg-green-900 pt-12 pb-0 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">

        {/* Breadcrumb */}
        <Breadcrumb crumbs={[
          { label: "Home",     href: "/" },
          { label: "About Us", href: null },
        ]} />

        {/* Split layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end mt-10">

          {/* Left — text */}
          <div className="pb-16">
            <span className="inline-flex items-center gap-2 bg-amber-400/15 text-amber-300 border border-amber-400/30 rounded-full px-4 py-1.5 text-xs font-semibold tracking-wider mb-6">
              🇳🇬 Our Story
            </span>

            <h1 className="font-display text-5xl lg:text-6xl font-semibold text-white leading-[1.06] mb-6">
              Bringing <em className="text-amber-400 italic">Nigeria's</em><br />
              Finest to the<br />
              World's Table
            </h1>

            <p className="text-white/65 text-lg leading-relaxed max-w-lg mb-8">
              NaijaExports was born from a simple truth: the diaspora deserves access to
              real, authentic Nigerian foodstuffs — not substitutes, not approximations.
              The real thing, properly packaged, shipped with care.
            </p>

            <div className="flex flex-wrap gap-3">
              <a href="/shop"
                className="bg-amber-500 hover:bg-amber-400 text-amber-950 font-semibold text-sm rounded-full px-7 py-3 transition-colors">
                Shop Our Products
              </a>
              <a href="/export"
                className="border border-white/30 hover:border-white/60 text-white text-sm font-medium rounded-full px-7 py-3 transition-colors">
                Export Enquiries
              </a>
            </div>
          </div>

          {/* Right — decorative visual block */}
          <div className="hidden lg:flex items-end justify-center relative">
            {/* Stacked info cards rising from bottom */}
            <div className="flex flex-col gap-3 w-full max-w-sm pb-8">
              {[
                { icon: "🌾", text: "Sourced directly from Nigerian farms" },
                { icon: "🔬", text: "NAFDAC approved & export certified"    },
                { icon: "✈️", text: "Shipped to 30+ countries worldwide"    },
                { icon: "💚", text: "Trusted by 5,000+ diaspora families"   },
              ].map(({ icon, text }, i) => (
                <div key={i}
                  className="bg-white/10 border border-white/15 rounded-xl px-5 py-3.5 flex items-center gap-3 backdrop-blur-sm"
                  style={{ marginLeft: i % 2 === 1 ? "2rem" : "0" }}>
                  <span className="text-2xl shrink-0">{icon}</span>
                  <p className="text-white/80 text-sm">{text}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

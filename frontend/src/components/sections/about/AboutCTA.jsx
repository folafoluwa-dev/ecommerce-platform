// src/components/sections/about/AboutCTA.jsx
// ──────────────────────────────────────────────────────────────
// WHAT IT DOES:
//   The final section of the About page. After reading the story,
//   values, team, and certifications — this is where we close.
//   Two paths: shop now (B2C) or request a quote (B2B).
//
// WHY IT MATTERS:
//   Every page needs a destination. Without a clear next action,
//   users leave. This section catches both buyer types and sends
//   them to the right funnel. Warm, human copy maintains the tone.
//
// BACKEND: static
// ──────────────────────────────────────────────────────────────

export default function AboutCTA() {
  return (
    <section className="py-24 px-6 bg-stone-50">
      <div className="max-w-3xl mx-auto text-center">

        {/* Emoji accent */}
        <div className="text-5xl mb-6">🌍</div>

        <p className="text-xs font-semibold text-green-600 uppercase tracking-widest mb-3">
          Ready to Get Started?
        </p>

        <h2 className="font-display text-4xl lg:text-5xl font-semibold text-gray-900 leading-tight mb-5">
          The Taste of Home Is{" "}
          <em className="text-green-700 italic">One Order Away</em>
        </h2>

        <p className="text-gray-500 text-base leading-relaxed max-w-xl mx-auto mb-10">
          Whether you're a family craving real egusi soup in Toronto, or a restaurant owner
          in London looking for a reliable supplier — we're here, we're real, and we're
          ready to serve you.
        </p>

        {/* Dual CTA buttons */}
        <div className="flex flex-wrap gap-4 justify-center mb-10">
          <a href="/shop"
            className="bg-green-800 hover:bg-green-700 text-white font-semibold text-sm rounded-full px-9 py-3.5 transition-colors">
            Shop Now
          </a>
          <a href="/export"
            className="bg-amber-500 hover:bg-amber-400 text-amber-950 font-semibold text-sm rounded-full px-9 py-3.5 transition-colors">
            Request Export Quote
          </a>
        </div>

        {/* Contact line */}
        <p className="text-sm text-gray-400">
          Questions?{" "}
          <a href="mailto:hello@naijaexports.com"
            className="text-green-700 hover:underline underline-offset-2">
            hello@naijaexports.com
          </a>
          {" · "}
          <a href="https://wa.me/2347000000000"
            className="text-green-700 hover:underline underline-offset-2">
            WhatsApp Us
          </a>
        </p>

      </div>
    </section>
  );
}
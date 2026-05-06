// src/components/sections/shop/ShopHero.jsx
// ──────────────────────────────────────────────────────────────
// WHAT IT DOES:
//   A compact header at the top of the shop page.
//   Shows the page title, a short description, and breadcrumb.
//   Lighter than the homepage hero — users are already in "browse mode".
//
// WHY IT MATTERS:
//   Gives clear page context. The sub-copy reinforces the brand
//   promise one more time right before users start browsing products.
//
// BACKEND: static
// ──────────────────────────────────────────────────────────────

import { Breadcrumb } from "../../ui/index.jsx";

export default function ShopHero() {
  return (
    <section className="bg-green-900 py-12 px-6">
      <div className="max-w-7xl mx-auto">

        <Breadcrumb crumbs={[
          { label: "Home", href: "/" },
          { label: "Shop", href: null },
        ]} />

        <div className="mt-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-4xl font-semibold text-white leading-tight">
              Our <em className="text-amber-400 italic">Products</em>
            </h1>
            <p className="text-white/55 text-sm mt-2 max-w-md">
              Premium Nigerian foodstuffs, export-certified and shipped worldwide.
              All products are NAFDAC approved.
            </p>
          </div>

          {/* Quick trust pill */}
          <div className="flex items-center gap-2 bg-white/10 border border-white/15 rounded-full px-4 py-2 text-white/70 text-xs shrink-0">
            <span className="text-green-400">●</span>
            Free shipping on orders over $200
          </div>
        </div>

      </div>
    </section>
  );
}

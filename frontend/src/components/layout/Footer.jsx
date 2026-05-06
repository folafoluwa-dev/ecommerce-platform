// src/components/layout/Footer.jsx
// ──────────────────────────────────
// Site-wide footer. Logo + description, 3 link columns, social icons,
// shipping destinations, copyright, and legal links.
//
// BACKEND: FOOTER_LINKS is static; social hrefs can come from /api/settings

import { FOOTER_LINKS } from "../../data/data.js";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gray-950 pt-12 pb-6 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Top: brand + link columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-10">

          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <p className="font-display text-xl font-semibold text-white">
              Naija<span className="text-amber-400">Exports</span>
            </p>
            <p className="text-xs text-white/35 leading-relaxed mt-3 max-w-50">
              Your trusted partner for premium Nigerian foodstuffs —
              delivered fresh to any corner of the globe.
            </p>

            {/* Social icons */}
            <div className="flex gap-3 mt-5">
              {[
                { icon: "📘", label: "Facebook", href: "#" },
                { icon: "📸", label: "Instagram", href: "#" },
                { icon: "🐦", label: "Twitter", href: "#" },
                { icon: "💬", label: "WhatsApp", href: "#" },
              ].map(({ icon, label, href }) => (
                <a key={label} href={href} aria-label={label}
                  className="w-8 h-8 bg-white/8 hover:bg-white/15 rounded-lg flex items-center justify-center text-sm transition-colors">
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {FOOTER_LINKS.map(({ title, links }) => (
            <div key={title}>
              <p className="text-[10px] font-semibold text-white/30 uppercase tracking-widest mb-4">
                {title}
              </p>
              {links.map(([label, href]) => (
                <a key={label} href={href}
                  className="block text-xs text-white/50 hover:text-white mb-2.5 transition-colors">
                  {label}
                </a>
              ))}
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/8 pt-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[11px] text-white/25">
            © {year} NaijaExports. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-white/25 text-xs">
            <span>Ships to:</span>
            <span className="text-base">🇬🇧 🇺🇸 🇨🇦 🇩🇪 🇫🇷 🇳🇱 🇦🇺</span>
          </div>
          <div className="flex gap-4">
            {[["Privacy Policy", "/privacy"], ["Terms of Service", "/terms"]].map(([label, href]) => (
              <a key={label} href={href}
                className="text-[11px] text-white/25 hover:text-white/60 transition-colors">
                {label}
              </a>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
}
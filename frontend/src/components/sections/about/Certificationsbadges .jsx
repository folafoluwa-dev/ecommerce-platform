// src/components/sections/about/CertificationsBadges.jsx
// ──────────────────────────────────────────────────────────────
// WHAT IT DOES:
//   Displays all certifications, licences, and compliance badges
//   in a clean grid. Dark background gives it a "official seal" weight.
//
// WHY IT MATTERS:
//   For an export food business, certifications are non-negotiable trust
//   signals. Buyers (especially wholesale buyers) need to know products
//   will clear customs. This section closes that concern definitively.
//   It's also important for SEO — search engines index this content.
//
// BACKEND: GET /api/about/certifications → [{ id, badge, title, sub }]
// ──────────────────────────────────────────────────────────────

import { CERTIFICATIONS } from "../../../data/data.js";

export default function CertificationsBadges({ certs = CERTIFICATIONS }) {
  return (
    <section className="py-20 px-6 bg-green-900">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-xs font-semibold text-amber-400 uppercase tracking-widest mb-2">
            Compliance & Standards
          </p>
          <h2 className="font-display text-3xl text-white font-semibold">
            Certified, Compliant &{" "}
            <em className="text-amber-400 not-italic">Trustworthy</em>
          </h2>
          <p className="text-white/50 text-sm mt-3 max-w-lg mx-auto">
            Every product we export meets Nigerian and international food safety regulations.
            Here's what that looks like in practice.
          </p>
        </div>

        {/* Certification cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {certs.map(({ id, badge, title, sub }) => (
            <div key={id}
              className="bg-white/8 border border-white/10 rounded-2xl px-6 py-5 flex items-start gap-4 hover:bg-white/12 transition-colors">
              <span className="text-3xl shrink-0 mt-0.5">{badge}</span>
              <div>
                <p className="text-white font-semibold text-sm">{title}</p>
                <p className="text-white/45 text-xs mt-0.5 leading-snug">{sub}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Download CTA */}
        <div className="mt-10 text-center">
          <a href="/certifications.pdf"
            className="inline-flex items-center gap-2 border border-white/25 hover:border-white/50 text-white/80 hover:text-white text-sm rounded-full px-6 py-2.5 transition-colors">
            <span>📄</span>
            Download Our Certification Documents
          </a>
        </div>

      </div>
    </section>
  );
}
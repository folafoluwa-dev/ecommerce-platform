// src/components/sections/WhyUs.jsx
// ────────────────────────────────────
// Six-card grid answering "why not just buy locally?"
// Each card = one concrete differentiator.
//
// BACKEND: static or CMS-driven cards via /api/why-us

import { WHY_ITEMS } from "../../../data/data.js";
import SectionHeader from "./SectionHeader.jsx";

export default function WhyUs({ items = WHY_ITEMS }) {
  return (
    <section className="py-16 px-6 max-w-7xl mx-auto">
      <SectionHeader
        tag="Why NaijaExports"
        title={
          <>What Makes Us <em className="text-green-700 not-italic">Different</em></>
        }
        sub="We're not just a store — we're your Nigerian food supply partner"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {items.map(({ icon, title, text }) => (
          <div key={title}
            className="bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-md transition-shadow">
            <div className="w-11 h-11 bg-green-50 rounded-xl flex items-center justify-center text-xl mb-4">
              {icon}
            </div>
            <h3 className="text-sm font-semibold text-gray-900 mb-2">{title}</h3>
            <p className="text-sm text-gray-500 leading-relaxed">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

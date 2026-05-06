// src/components/ui/SectionHeader.jsx
// ─────────────────────────────────────
// Reusable section heading used across all content sections.
// Keeps the eyebrow tag + title + subtitle pattern consistent.
//
// PROPS:
//   tag   — small uppercase label above the title  e.g. "Browse by Type"
//   title — main heading (can be a JSX node for italic/coloured words)
//   sub   — optional subtitle string

export default function SectionHeader({ tag, title, sub }) {
  return (
    <div className="mb-9">
      <p className="text-xs font-semibold text-green-600 uppercase tracking-widest mb-1">
        {tag}
      </p>
      <h2 className="font-display text-3xl font-semibold text-gray-900 leading-tight">
        {title}
      </h2>
      {sub && (
        <p className="text-sm text-gray-500 mt-1">{sub}</p>
      )}
    </div>
  );
}
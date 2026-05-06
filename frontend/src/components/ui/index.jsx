// src/components/ui/SectionHeader.jsx
// Reusable heading pattern: eyebrow tag + title + optional subtitle.
// Used on every content section across all pages.

export function SectionHeader({ tag, title, sub, center = false }) {
  return (
    <div className={`mb-9 ${center ? "text-center" : ""}`}>
      {tag && (
        <p className="text-xs font-semibold text-green-600 uppercase tracking-widest mb-1">
          {tag}
        </p>
      )}
      <h2 className="font-display text-3xl font-semibold text-gray-900 leading-tight">
        {title}
      </h2>
      {sub && (
        <p className={`text-sm text-gray-500 mt-2 ${center ? "max-w-xl mx-auto" : ""}`}>
          {sub}
        </p>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────

// src/components/ui/Stars.jsx
// Renders filled/empty star icons for a rating value.
export function Stars({ count, size = "text-xs" }) {
  const full  = Math.floor(count);
  const empty = 5 - full;
  return (
    <span className={`text-amber-400 ${size}`}>
      {"★".repeat(full)}{"☆".repeat(empty)}
    </span>
  );
}

// ─────────────────────────────────────────────────────────────────

// src/components/ui/Breadcrumb.jsx
// Shows page location: Home > Shop  or  Home > About Us
// PROPS: crumbs = [{ label, href }, ...]  last item has no href
export function Breadcrumb({ crumbs = [] }) {
  return (
    <nav className="flex items-center gap-2 text-xs text-gray-400">
      {crumbs.map((crumb, i) => (
        <span key={i} className="flex items-center gap-2">
          {crumb.href ? (
            <a href={crumb.href} className="hover:text-green-700 transition-colors">
              {crumb.label}
            </a>
          ) : (
            <span className="text-gray-700 font-medium">{crumb.label}</span>
          )}
          {i < crumbs.length - 1 && <span className="text-gray-300">/</span>}
        </span>
      ))}
    </nav>
  );
}

// ─────────────────────────────────────────────────────────────────

// src/components/ui/Badge.jsx
// Small pill badge used on product cards.
export function Badge({ label, className = "bg-green-700 text-white" }) {
  return (
    <span className={`text-[10px] font-semibold px-2.5 py-1 rounded-full ${className}`}>
      {label}
    </span>
  );
}
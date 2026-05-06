// src/components/layout/AnnouncementBar.jsx
// ─────────────────────────────────────────
// Thin coloured strip at the very top of every page.
// Shows a promo code, free-shipping threshold, or key notice.
//
// BACKEND: fetch from /api/announcement
//   { message, minOrder, code, discount }

import { ANNOUNCEMENT } from "../../data/data.js";

export default function AnnouncementBar({
  message = ANNOUNCEMENT.message,
  minOrder = ANNOUNCEMENT.minOrder,
  code = ANNOUNCEMENT.code,
  discount = ANNOUNCEMENT.discount,
}) {
  return (
    <div className="bg-amber-500 text-amber-950 text-center text-xs font-medium py-2 px-4 tracking-wide">
      🌍 <strong>{message}</strong>
      {" · "}Free shipping on orders over <strong>{minOrder}</strong>
      {" · "}Use code{" "}
      <strong className="underline underline-offset-2 cursor-pointer">{code}</strong>
      {" "}for {discount}
    </div>
  );
}
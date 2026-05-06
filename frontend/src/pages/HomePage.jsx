// src/pages/HomePage.jsx
// ──────────────────────
// Root homepage. Imports each section component and wires them together.
// Cart state lives here and is passed down to Navbar and FeaturedProducts.
//
// ── SETUP CHECKLIST ────────────────────────────────────────────
// 1. Fonts — add to public/index.html <head>:
//    <link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,400;0,600;1,400&family=DM+Sans:wght@400;500;600&display=swap" rel="stylesheet">
//
// 2. Tailwind config — add to theme.extend.fontFamily:
//    display: ['Fraunces', 'serif'],
//    body:    ['DM Sans', 'sans-serif'],
//
// 3. Global CSS (src/index.css) — add keyframe for slider progress bar:
//    @keyframes slideProgress {
//      from { width: 0% }
//      to   { width: 100% }
//    }
//
// 4. Images — in production replace the base64 strings in data.js with
//    CDN URLs (Cloudinary, S3, etc.) or local imports:
//    import peppersImg from "../assets/slides/peppers.jpg"
// ───────────────────────────────────────────────────────────────

import { useState } from "react";

// Layout
import AnnouncementBar from "../components/layout/AnnouncementBar.jsx";
import Navbar from "../components/layout/Navbar.jsx";
import Footer from "../components/layout/Footer.jsx";

// Sections
import HeroSlider from "../components/sections/home/HeroSlider.jsx";
import TrustBar from "../components/sections/home/TrustBar.jsx";
import Categories from "../components/sections/categories/Categories.jsx";
import FeaturedProducts from "../components/sections/home/FeaturedProducts.jsx";
import ExportBanner from "../components/sections/home/Exportbanner.jsx";
import WhyUs from "../components/sections/home/WhyUs.jsx";
import Testimonials from "../components/sections/home/Testimonials.jsx";
import Newsletter from "../components/sections/home/Newsletter.jsx";
import { getAccessToken } from "../utils/auth.js";
import { useNavigate } from "react-router-dom";

export default function HomePage() {
  const [cartCount, setCartCount] = useState(0);
  const isAuthenticated = !!getAccessToken();
  const navigate = useNavigate();

  const handleAddToCart = (product) => {
    if (isAuthenticated === true) {
      setCartCount(c => c + 1);
      console.log("Added to cart:", product.name);
    } else {
      navigate('/login')
    }
  };



  return (
    <div className="font-body bg-stone-50 min-h-screen">

      {/* 1 ─ Promo notice strip */}
      <AnnouncementBar />

      {/* 2 ─ Sticky top navigation */}
      <Navbar cartCount={cartCount} />

      {/* 3 ─ Full-width image slider (your 5 photos) */}
      <HeroSlider />

      {/* 4 ─ Four trust signals: shipping / secure / certified / returns */}
      <TrustBar />

      {/* 5 ─ Category grid for quick navigation */}
      <Categories />

      {/* 6 ─ Bestseller product cards with add-to-cart */}
      <FeaturedProducts onAddToCart={handleAddToCart} />

      {/* 7 ─ B2B export call-to-action for bulk buyers */}
      <ExportBanner />

      {/* 8 ─ Six differentiator cards (why choose us) */}
      <WhyUs />

      {/* 9 ─ Customer testimonials from the diaspora */}
      <Testimonials />

      {/* 10 ─ Email subscription capture */}
      <Newsletter />

      {/* 11 ─ Site footer */}
      <Footer />

    </div>
  );
}

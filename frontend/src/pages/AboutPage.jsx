// src/pages/AboutPage.jsx
// ──────────────────────────────────────────────────────────────
// Assembles all About Us sections in order.
// This file should stay thin — just imports and layout.
// All logic and data live in the individual section components.
//
// ROUTE: /about
// ──────────────────────────────────────────────────────────────

import Navbar from "../components/layout/Navbar.jsx";
import Footer from "../components/layout/Footer.jsx";
import StatsBar from "../components/sections/about/Statsbar.jsx";
import AboutHero from "../components/sections/about/Abouthero .jsx";
import OurValues from "../components/sections/about/Ourvalues.jsx";
import MeetTheTeam from "../components/sections/about/Meettheteam .jsx";
import CertificationsBadges from "../components/sections/about/Certificationsbadges .jsx";

export default function AboutPage() {
  return (
    <div className="font-body bg-stone-50 min-h-screen">

      {/* Shared layout */}
      <Navbar />

      {/* 1. Hero — brand statement + emotional hook */}
      <AboutHero />


      {/* 3. Stats Bar — hard numbers, credibility */}
      <StatsBar />

      {/* 4. Our Values — 4 principles that answer buyer concerns */}
      <OurValues />

      {/* 5. Team — real people, humanises the brand */}
      <MeetTheTeam />

      {/* Shared layout */}
      <Footer />

    </div>
  );
}

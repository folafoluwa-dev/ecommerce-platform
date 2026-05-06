// src/components/sections/HeroSlider.jsx
// ────────────────────────────────────────
// Full-width cinematic hero slider with your 5 product images.
//
// FEATURES:
//   - Cross-fade transition between slides (opacity, 1s)
//   - Staggered text animation per slide (badge → headline → sub → CTAs)
//   - Dark left-to-right gradient overlay so text is always readable
//   - Prev/Next arrow buttons
//   - Dot navigation with animated progress bar under active dot
//   - Slide counter (01 / 05) top-right
//   - Auto-advances every autoPlayMs ms, pauses on hover
//
// PROPS:
//   slides      — array of slide objects (defaults to SLIDES from data.js)
//   autoPlayMs  — ms per slide (default 5500)

import { useState, useEffect, useCallback } from "react";
import { SLIDES, IMG_BASKET, IMG_PEPPERS, IMG_AISLE, IMG_WOMAN, IMG_VEGGIES } from "../../../data/data.js";

// Fallback images in case the imports don't work
const FALLBACK_IMAGES = {
  1: "https://images.unsplash.com/photo-1596040033229-a9821a9c8e6c?w=1200&h=600&fit=crop",
  2: "https://images.unsplash.com/photo-1596040033229-a9821a9c8e6c?w=1200&h=600&fit=crop",
  3: "https://images.unsplash.com/photo-1596040033229-a9821a9c8e6c?w=1200&h=600&fit=crop",
  4: "https://images.unsplash.com/photo-1596040033229-a9821a9c8e6c?w=1200&h=600&fit=crop",
  5: "https://images.unsplash.com/photo-1596040033229-a9821a9c8e6c?w=1200&h=600&fit=crop",
};

// ── Progress bar under active dot ──────────────────────────────
function DotProgress({ active, duration }) {
  return (
    <div className="h-0.5 w-8 bg-white/20 rounded-full overflow-hidden mt-1">
      {active && (
        <div
          className="h-full bg-amber-400 rounded-full"
          style={{
            animation: `slideProgress ${duration}ms linear forwards`,
            width: "0%"
          }}
        />
      )}
    </div>
  );
}

// ── Text + CTA layer for each slide ────────────────────────────
function SlideContent({ slide, active }) {
  // Ensure headline is always an array
  const headlineLines = Array.isArray(slide.headline) ? slide.headline : [slide.headline];

  return (
    <div className={`absolute inset-0 flex items-center transition-all duration-1000 ${active ? "opacity-100 z-20" : "opacity-0 z-10 pointer-events-none"}`}>
      {/* Left-to-right dark gradient — makes white text legible over any photo */}
      <div className={`absolute inset-0 bg-linear-to-r ${slide.overlay || "from-black/80 via-black/50 to-transparent"}`} />

      <div className="relative z-30 px-4 sm:px-8 lg:px-16 xl:px-24 max-w-2xl">
        {/* Badge */}
        <div className={`transform transition-all duration-700 delay-100 ${active ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
          <span className="inline-flex items-center gap-2 bg-amber-400/20 backdrop-blur-sm text-amber-300 border border-amber-400/35 rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold tracking-wider mb-5">
            {slide.badge || "Featured"}
          </span>
        </div>

        {/* Headline */}
        <h1 className={`font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4 sm:mb-6 transition-all duration-700 delay-200 ${active ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}`}>
          {headlineLines.map((line, i) => (
            <span key={i} className={`block ${i === 0 ? "text-amber-400" : "text-white"} ${i === 1 ? "mt-2" : ""}`}>
              {line}
            </span>
          ))}
        </h1>

        {/* Sub-copy */}
        <p className={`text-white/80 text-sm sm:text-base md:text-lg leading-relaxed max-w-lg mb-6 sm:mb-8 transition-all duration-700 delay-300 ${active ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
          {slide.sub || "Discover authentic Nigerian ingredients delivered worldwide"}
        </p>

        {/* CTAs */}
        <div className={`flex flex-wrap gap-3 transition-all duration-700 delay-400 ${active ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
          {slide.primaryCTA && (
            <a
              href={slide.primaryCTA.href}
              className="bg-amber-500 hover:bg-amber-400 text-amber-950 font-semibold text-sm sm:text-base rounded-full px-5 sm:px-7 py-2.5 sm:py-3 transition-all transform hover:scale-105 shadow-lg"
            >
              {slide.primaryCTA.label}
            </a>
          )}
          {slide.secondaryCTA && (
            <a
              href={slide.secondaryCTA.href}
              className="border border-white/35 hover:border-white/65 text-white text-sm sm:text-base font-medium rounded-full px-5 sm:px-7 py-2.5 sm:py-3 transition-all backdrop-blur-sm hover:bg-white/10"
            >
              {slide.secondaryCTA.label}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Main Slider ─────────────────────────────────────────────────
export default function HeroSlider({ slides = SLIDES, autoPlayMs = 5500 }) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [imagesLoaded, setImagesLoaded] = useState({});
  const total = slides.length;

  const next = useCallback(() => setCurrent(c => (c + 1) % total), [total]);
  const prev = useCallback(() => setCurrent(c => (c - 1 + total) % total), [total]);

  // Auto-advance; pause on hover so users can read
  useEffect(() => {
    if (paused) return;
    const t = setInterval(next, autoPlayMs);
    return () => clearInterval(t);
  }, [next, autoPlayMs, paused]);

  // Get image URL for a slide
  const getImageUrl = (slide, index) => {
    if (slide.image && typeof slide.image === 'string' && !slide.image.startsWith('..')) {
      return slide.image;
    }
    // Map fallback images based on slide id or index
    const fallbackMap = {
      1: IMG_BASKET,
      2: IMG_PEPPERS,
      3: IMG_VEGGIES,
      4: IMG_AISLE,
      5: IMG_WOMAN,
    };
    return fallbackMap[slide.id] || FALLBACK_IMAGES[index + 1];
  };

  return (
    <section
      className="relative w-full overflow-hidden bg-gray-950"
      style={{ height: "clamp(450px, 85vh, 750px)" }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* All slides stacked — only the active one is visible */}
      {slides.map((slide, i) => (
        <div
          key={slide.id || i}
          className={`absolute inset-0 transition-opacity duration-1000 ${i === current ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
        >
          <img
            src={getImageUrl(slide, i)}
            alt={slide.badge || `Slide ${i + 1}`}
            className="absolute inset-0 w-full h-full object-cover"
            style={{ objectPosition: slide.position || "center center" }}
            loading={i === 0 ? "eager" : "lazy"}
            onError={(e) => {
              // Fallback if image fails to load
              e.target.src = "https://images.unsplash.com/photo-1596040033229-a9821a9c8e6c?w=1200&h=600&fit=crop";
            }}
          />
          <SlideContent slide={slide} active={i === current} />
        </div>
      ))}

      {/* Prev arrow */}
      <button
        onClick={prev}
        aria-label="Previous slide"
        className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-30 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/40 hover:bg-black/60 border border-white/20 flex items-center justify-center text-white backdrop-blur-sm transition-all hover:scale-110"
      >
        <svg
          style={{ width: 16, height: 16 }}
          fill="none"
          stroke="currentColor"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          viewBox="0 0 24 24"
        >
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>

      {/* Next arrow */}
      <button
        onClick={next}
        aria-label="Next slide"
        className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-30 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/40 hover:bg-black/60 border border-white/20 flex items-center justify-center text-white backdrop-blur-sm transition-all hover:scale-110"
      >
        <svg
          style={{ width: 16, height: 16 }}
          fill="none"
          stroke="currentColor"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          viewBox="0 0 24 24"
        >
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>

      {/* Dot navigation + progress bars */}
      <div className="absolute bottom-4 sm:bottom-7 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3 sm:gap-5">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Go to slide ${i + 1}`}
            className="flex flex-col items-center group"
          >
            <div
              className={`rounded-full transition-all duration-300 ${i === current
                  ? "bg-amber-400 w-6 sm:w-8 h-1.5 sm:h-2"
                  : "bg-white/40 group-hover:bg-white/65 w-1.5 sm:w-2 h-1.5 sm:h-2"
                }`}
            />
            <DotProgress active={i === current} duration={autoPlayMs} />
          </button>
        ))}
      </div>

      {/* Slide counter — top right */}
      <div className="absolute top-4 sm:top-5 right-4 sm:right-6 z-30 bg-black/30 backdrop-blur-sm px-2 sm:px-3 py-1 rounded-full">
        <span className="text-white/70 text-xs sm:text-sm font-medium tabular-nums">
          {String(current + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
      </div>

      {/* Add animation keyframes to page */}
      <style jsx>{`
        @keyframes slideProgress {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>
    </section>
  );
}
// src/components/sections/Newsletter.jsx
// ─────────────────────────────────────────
// Email capture section for reorder reminders, promos, new arrivals.
// Gold/amber background makes it stand out from surrounding sections.
//
// BACKEND: POST /api/newsletter  body: { email }
//   On success: show confirmation message
//   On error: show inline error

import { useState } from "react";

export default function Newsletter() {
  const [email,     setEmail]     = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error,     setError]     = useState("");

  const handleSubmit = async () => {
    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");

    // TODO: replace with real API call
    // await fetch("/api/newsletter", {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify({ email }),
    // });

    setSubmitted(true);
  };

  return (
    <section className="bg-amber-500 py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">

        {/* Copy */}
        <div>
          <h3 className="font-display text-2xl font-semibold text-amber-950">
            Get Deals & New Arrivals
          </h3>
          <p className="text-amber-900/65 text-sm mt-1">
            Join 5,000+ subscribers. No spam, only good stuff.
          </p>
        </div>

        {/* Form */}
        {submitted ? (
          <p className="text-amber-950 font-semibold text-sm">
            🎉 You're in! Check your inbox.
          </p>
        ) : (
          <div className="flex flex-col gap-1 w-full sm:w-auto">
            <div className="flex gap-2">
              <input
                value={email}
                onChange={e => setEmail(e.target.value)}
                onKeyDown={e => e.key === "Enter" && handleSubmit()}
                className="bg-amber-950/10 border border-amber-700/30 text-amber-950 placeholder-amber-800/55 rounded-full px-5 py-2.5 text-sm outline-none flex-1 sm:w-64"
                placeholder="Enter your email address"
              />
              <button
                onClick={handleSubmit}
                className="bg-green-800 hover:bg-green-700 text-white text-sm font-semibold rounded-full px-6 py-2.5 transition-colors shrink-0">
                Subscribe
              </button>
            </div>
            {error && (
              <p className="text-amber-950/70 text-xs pl-4">{error}</p>
            )}
          </div>
        )}

      </div>
    </section>
  );
}
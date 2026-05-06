// src/components/sections/about/OurStory.jsx
// ──────────────────────────────────────────────────────────────
// WHAT IT DOES:
//   Tells the brand's origin story in a human, editorial layout.
//   Left column = flowing prose. Right column = timeline milestones.
//
// WHY IT MATTERS:
//   Storytelling converts browsers into believers. A timeline gives
//   concrete proof that this is a real, growing business — not a dropshipper.
//   It also sets up the emotional "we get you" connection with diaspora buyers.
//
// BACKEND: static / CMS. Timeline items from /api/about/timeline
// ──────────────────────────────────────────────────────────────

const TIMELINE = [
  { year: "2016", event: "Founded in Lagos with a single product: premium egusi seeds." },
  { year: "2018", event: "First international shipment — 50kg to a London grocery store." },
  { year: "2020", event: "Received NAFDAC approval. Launched online direct-to-consumer store." },
  { year: "2022", event: "Expanded to 20+ countries. Crossed 1,000 monthly orders milestone." },
  { year: "2024", event: "Now serving 30+ countries with 50+ products and a growing wholesale network." },
];

export default function OurStory({ timeline = TIMELINE }) {
  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

        {/* Left — narrative prose */}
        <div>
          <p className="text-xs font-semibold text-green-600 uppercase tracking-widest mb-3">
            How We Started
          </p>
          <h2 className="font-display text-4xl font-semibold text-gray-900 leading-tight mb-6">
            A Kitchen in Lagos.<br />
            A <em className="text-green-700 italic">Dream</em> for the World.
          </h2>

          <div className="space-y-5 text-gray-600 text-[15px] leading-relaxed">
            <p>
              It started with a phone call. Our founder Chidinma's sister, living in London,
              complained she couldn't find decent egusi anywhere — only dusty, old stock
              from unlabeled bags at the back of a market stall.
            </p>
            <p>
              Chidinma had spent over a decade in supply chain management. She knew farmers
              in Anambra, Ogun, and Cross River who grew world-class produce — produce that
              never made it past Lagos markets. She saw the gap immediately.
            </p>
            <p>
              In 2016, she started small: one WhatsApp group, twenty families in the UK,
              and a commitment to pack every item herself and ship it properly. By 2018,
              the first pallet went to a grocery store in Peckham. By 2020, NaijaExports
              had a warehouse, a NAFDAC licence, and a website.
            </p>
            <p>
              Today we serve thousands of customers across 30+ countries — but the mission
              is exactly the same as that first phone call: <strong className="text-gray-800">get the
              real thing, from the source, to you.</strong>
            </p>
          </div>
        </div>

        {/* Right — timeline */}
        <div className="lg:pt-12">
          <p className="text-xs font-semibold text-green-600 uppercase tracking-widest mb-6">
            Our Journey
          </p>
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-5 top-0 bottom-0 w-px bg-green-100" />

            <div className="space-y-8">
              {timeline.map(({ year, event }, i) => (
                <div key={year} className="flex gap-5 items-start">
                  {/* Dot on the line */}
                  <div className="shrink-0 w-10 h-10 rounded-full bg-green-700 flex items-center justify-center relative z-10">
                    <div className="w-3 h-3 rounded-full bg-amber-400" />
                  </div>
                  <div className="pt-1.5">
                    <p className="font-display text-lg font-semibold text-green-700">{year}</p>
                    <p className="text-sm text-gray-600 leading-relaxed mt-1">{event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
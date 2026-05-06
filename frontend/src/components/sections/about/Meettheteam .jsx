// src/components/sections/about/MeetTheTeam.jsx
// ──────────────────────────────────────────────────────────────
// WHAT IT DOES:
//   Introduces the four key people behind the business.
//   Each card shows: avatar initials, name, role, and short bio.
//
// WHY IT MATTERS:
//   People buy from people. Showing real team members (even with
//   initials instead of photos initially) humanises the brand and
//   builds the trust needed for repeat purchases and wholesale accounts.
//   Replace initials with real photos when available.
//
// BACKEND: GET /api/about/team → [{ id, name, role, bio, initials, bg, text }]
//   When you have photos: add `photo` field and use <img> instead of initials div
// ──────────────────────────────────────────────────────────────

import { TEAM_MEMBERS } from "../../../data/data.js";
import { SectionHeader } from "../../ui/index.jsx";

// Single team member card
function TeamCard({ member = TEAM_MEMBERS }) {
  const { name, role, bio, initials, bg, text, photo } = member;

  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-lg transition-shadow group">

      {/* Avatar — show photo if available, else initials */}
      <div className="mb-5">
        {photo ? (
          <img
            src={photo}
            alt={name}
            className="w-20 h-20 rounded-2xl object-cover"
          />
        ) : (
          <div className={`w-20 h-20 rounded-2xl ${bg} flex items-center justify-center`}>
            <span className={`font-display text-2xl font-semibold ${text}`}>
              {initials}
            </span>
          </div>
        )}
      </div>

      {/* Info */}
      <h3 className="font-semibold text-gray-900 text-base mb-0.5">{name}</h3>
      <p className="text-xs font-semibold text-green-600 uppercase tracking-wider mb-3">
        {role}
      </p>
      <p className="text-sm text-gray-500 leading-relaxed">{bio}</p>

      {/* Hover indicator */}
      <div className="mt-5 flex items-center gap-2 text-green-700 text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">
        <span>Connect on LinkedIn</span>
        <span>→</span>
      </div>
    </div>
  );
}

export default function MeetTheTeam({ members = TEAM_MEMBERS }) {
  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto">

        <SectionHeader
          tag="The People Behind It"
          title={<>Meet the <em className="text-green-700 italic">Team</em></>}
          sub="A small, expert team united by one goal — getting real Nigerian food to you, reliably."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {members.map(member => (
            <TeamCard key={member.id} member={member} />
          ))}
        </div>

        {/* Hiring note */}
        {/* <div className="mt-10 bg-green-50 border border-green-100 rounded-2xl px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="font-semibold text-gray-900 text-sm">We're growing 🌱</p>
            <p className="text-sm text-gray-500 mt-0.5">
              Interested in joining the NaijaExports team? We're always looking for passionate people.
            </p>
          </div>
          <a href="/careers"
            className="shrink-0 bg-green-700 hover:bg-green-600 text-white text-sm font-semibold rounded-full px-6 py-2.5 transition-colors">
            View Openings
          </a>
        </div> */}

      </div>
    </section>
  );
}

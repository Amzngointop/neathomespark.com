"use client";

import Link from "next/link";
import { useState } from "react";

const rooms = ["Kitchen", "Bathroom", "Living Room", "Bedroom", "Hallway"] as const;
const challenges = ["Dust & Allergens", "Stubborn Stains", "Pet Hair", "Clutter & Organization", "Floor Care"] as const;

type Room = (typeof rooms)[number];
type Challenge = (typeof challenges)[number];

interface Recommendation {
  title: string;
  description: string;
  href: string;
}

const matrix: Record<string, Recommendation> = {
  "Kitchen|Dust & Allergens": {
    title: "Microfiber Cloths & Dusters",
    description: "Lint-free microfiber traps fine dust on counters and appliances instead of scattering it.",
    href: "/best/microfiber-dusters",
  },
  "Kitchen|Stubborn Stains": {
    title: "Scrub Brushes",
    description: "A stiff-bristle scrub brush cuts through baked-on grease and grime on stovetops and sinks.",
    href: "/best/scrub-brushes",
  },
  "Kitchen|Pet Hair": {
    title: "Vacuum Cleaners",
    description: "A vacuum with a pet-hair brush roll handles shedding around feeding areas and floors.",
    href: "/best/vacuum-cleaners",
  },
  "Kitchen|Clutter & Organization": {
    title: "How to Organize Kitchen Drawers",
    description: "A step-by-step system for assigning every drawer a single, maintainable job.",
    href: "/guides/how-to-organize-kitchen-drawers",
  },
  "Kitchen|Floor Care": {
    title: "How to Clean Every Type of Floor",
    description: "Match your mop and technique to tile, hardwood, or vinyl without damaging the finish.",
    href: "/guides/how-to-clean-floors-by-type",
  },
  "Bathroom|Dust & Allergens": {
    title: "Microfiber Cloths & Dusters",
    description: "Streak-free microfiber wipes mirrors and fixtures without leaving lint behind.",
    href: "/best/microfiber-dusters",
  },
  "Bathroom|Stubborn Stains": {
    title: "Scrub Brushes",
    description: "Stiff bristles break down soap scum and grout discoloration that sprays alone can't lift.",
    href: "/best/scrub-brushes",
  },
  "Bathroom|Pet Hair": {
    title: "Vacuum Cleaners",
    description: "A handheld or stick vacuum quickly clears pet hair from bath mats and tile.",
    href: "/best/vacuum-cleaners",
  },
  "Bathroom|Clutter & Organization": {
    title: "Drawer & Cabinet Organizers",
    description: "Stackable bins and trays keep toiletries and supplies sorted under the sink.",
    href: "/best/drawer-cabinet-organizers",
  },
  "Bathroom|Floor Care": {
    title: "Mops & Floor Care",
    description: "A spin mop with separate clean and dirty water keeps tile floors hygienic.",
    href: "/best/mops-floor-care",
  },
  "Living Room|Dust & Allergens": {
    title: "Microfiber Cloths & Dusters",
    description: "An extendable duster reaches shelves, electronics, and ceiling fans without a step stool.",
    href: "/best/microfiber-dusters",
  },
  "Living Room|Stubborn Stains": {
    title: "Vacuum Cleaners",
    description: "A vacuum with upholstery attachments lifts embedded stains and debris from sofas and rugs.",
    href: "/best/vacuum-cleaners",
  },
  "Living Room|Pet Hair": {
    title: "Vacuum Cleaners",
    description: "An anti-tangle pet brush roll clears hair from carpet and upholstery in one pass.",
    href: "/best/vacuum-cleaners",
  },
  "Living Room|Clutter & Organization": {
    title: "Deep Cleaning Schedule",
    description: "A weekly and monthly checklist that keeps shared living spaces tidy without big resets.",
    href: "/guides/deep-cleaning-schedule",
  },
  "Living Room|Floor Care": {
    title: "How to Clean Every Type of Floor",
    description: "Floor-specific guidance for hardwood, carpet, and rugs in shared living spaces.",
    href: "/guides/how-to-clean-floors-by-type",
  },
  "Bedroom|Dust & Allergens": {
    title: "Microfiber Cloths & Dusters",
    description: "Washable microfiber dusters capture allergens from nightstands, shelves, and headboards.",
    href: "/best/microfiber-dusters",
  },
  "Bedroom|Stubborn Stains": {
    title: "Mops & Floor Care",
    description: "A flat mop with washable pads handles spot stains on bedroom hard floors.",
    href: "/best/mops-floor-care",
  },
  "Bedroom|Pet Hair": {
    title: "Vacuum Cleaners",
    description: "A lightweight stick vacuum makes quick work of pet hair on bedroom carpet and rugs.",
    href: "/best/vacuum-cleaners",
  },
  "Bedroom|Clutter & Organization": {
    title: "Closet Organization System",
    description: "A full framework for zoning a closet so clothing and accessories stay easy to maintain.",
    href: "/guides/closet-organization-system",
  },
  "Bedroom|Floor Care": {
    title: "Vacuum Cleaners",
    description: "Regular vacuuming with the right brush roll keeps bedroom carpet and rugs allergen-free.",
    href: "/best/vacuum-cleaners",
  },
  "Hallway|Dust & Allergens": {
    title: "Microfiber Cloths & Dusters",
    description: "A duster with a long handle clears cobwebs and dust from corners and light fixtures.",
    href: "/best/microfiber-dusters",
  },
  "Hallway|Stubborn Stains": {
    title: "Scrub Brushes",
    description: "A long-handled scrub brush tackles tracked-in dirt and stains near entryways.",
    href: "/best/scrub-brushes",
  },
  "Hallway|Pet Hair": {
    title: "Vacuum Cleaners",
    description: "A cordless stick vacuum handles quick pet-hair cleanups in high-traffic hallways.",
    href: "/best/vacuum-cleaners",
  },
  "Hallway|Clutter & Organization": {
    title: "Laundry & Hampers",
    description: "A dedicated hamper or basket near the entryway keeps shoes, bags, and laundry off the floor.",
    href: "/best/laundry-hampers",
  },
  "Hallway|Floor Care": {
    title: "Mops & Floor Care",
    description: "A durable mop system handles the heavier foot traffic that hallways see daily.",
    href: "/best/mops-floor-care",
  },
};

export default function FindCleaningSolution() {
  const [room, setRoom] = useState("");
  const [challenge, setChallenge] = useState("");
  const [result, setResult] = useState<Recommendation | null>(null);

  function handleFind() {
    if (!room || !challenge) return;
    setResult(matrix[`${room}|${challenge}`] ?? null);
  }

  return (
    <section style={{ background: "#1a1a2e" }} className="py-16">
      <div className="max-w-[800px] mx-auto px-6 text-center">
        <h2 className="font-serif text-[28px] font-bold text-white">Find Your Cleaning Solution</h2>
        <p className="text-[15px] text-[#cfcfd8] mt-2">
          Tell us about your space and your biggest cleaning challenge.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8">
          <select
            value={room}
            onChange={(e) => setRoom(e.target.value)}
            className="w-full sm:w-auto px-4 py-3 rounded-[2px] text-[14px] bg-white text-[#1a1a1a] border border-[#3a3a52] min-w-[220px]"
          >
            <option value="">Select a room...</option>
            {rooms.map((r: Room) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>

          <select
            value={challenge}
            onChange={(e) => setChallenge(e.target.value)}
            className="w-full sm:w-auto px-4 py-3 rounded-[2px] text-[14px] bg-white text-[#1a1a1a] border border-[#3a3a52] min-w-[220px]"
          >
            <option value="">Select a challenge...</option>
            {challenges.map((c: Challenge) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleFind}
            disabled={!room || !challenge}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Find My Solution
          </button>
        </div>

        {result && (
          <div className="mt-8 bg-white rounded-[4px] p-6 text-left" style={{ borderLeft: "3px solid #3a7d44" }}>
            <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-accent">Recommended</span>
            <h3 className="font-serif text-[20px] font-bold text-[#1a1a1a] mt-1">{result.title}</h3>
            <p className="text-[14px] text-[#555555] mt-2 leading-relaxed">{result.description}</p>
            <Link href={result.href} className="text-[13px] font-semibold text-accent mt-3 inline-block">
              View recommendation →
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

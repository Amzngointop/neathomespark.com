import Link from "next/link";
import { BookOpen } from "lucide-react";
import { guides } from "@/data/guides";

const featuredSlugs = ["microfiber-vs-cotton-cleaning", "deep-cleaning-schedule", "how-to-organize-kitchen-drawers"];

export default function LatestGuides() {
  const latest = featuredSlugs
    .map((slug) => guides.find((g) => g.slug === slug))
    .filter((g): g is NonNullable<typeof g> => g !== undefined);
  return (
    <section className="max-w-7xl mx-auto px-4 md:px-6 py-14 border-t border-[#e8e8e8]">
      <div className="mb-8">
        <h2 className="font-serif text-[32px] font-bold italic text-[#111111]">Our Latest Guides</h2>
        <div style={{ width: 48, height: 4, background: "#8bc34a" }} className="mt-3" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {latest.map((g) => (
          <Link key={g.slug} href={`/guides/${g.slug}`} className="group block">
            <div
              style={{
                width: "100%",
                height: 220,
                position: "relative",
                background: "#e8ede0",
                borderRadius: "3px",
                overflow: "hidden",
              }}
            >
              {g.coverImage ? (
                <img
                  src={g.coverImage}
                  alt={g.title}
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
              ) : (
                <BookOpen
                  size={40}
                  style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)" }}
                  className="text-[#aaaaaa]"
                />
              )}
            </div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-accent mt-3.5 block">
              {g.category}
            </span>
            <h3 className="font-serif text-xl font-bold text-[#111111] mt-1.5 leading-[1.3] group-hover:text-accent transition-colors">
              {g.title}
            </h3>
            <p className="text-xs text-[#888888] mt-2">By NeatHomeSpark Editorial Team</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

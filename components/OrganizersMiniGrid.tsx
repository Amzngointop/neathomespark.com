import Link from "next/link";
import { getProductsByCategory } from "@/data/products";

export default function OrganizersMiniGrid() {
  const items = getProductsByCategory("drawer-cabinet-organizers").slice(0, 3);

  return (
    <section style={{ background: "#f0f5e6" }} className="py-12">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <Link href="/best/drawer-cabinet-organizers" className="flex items-center gap-3 mb-8 group">
          <h2 className="font-serif text-[26px] font-bold text-[#111111] group-hover:text-accent transition-colors">
            Drawer & Closet Organizers
          </h2>
          <span className="text-accent text-xl">→</span>
        </Link>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((p) => (
            <div key={p.id} className="flex gap-4 items-start bg-white rounded-[4px] p-4 border border-[#e0e0e0]">
              <div
                style={{
                  width: 80,
                  height: 80,
                  flexShrink: 0,
                  background: "#f8f8f8",
                  position: "relative",
                  overflow: "hidden",
                  borderRadius: "3px",
                }}
              >
                <img
                  src={p.imageUrl}
                  alt={p.name}
                  style={{
                    position: "absolute",
                    top: "10%",
                    left: "10%",
                    width: "80%",
                    height: "80%",
                    objectFit: "contain",
                  }}
                />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-[#111111]">{p.shortName}</h4>
                <p className="text-xs text-[#666666] leading-relaxed mt-1 line-clamp-2">{p.summary}</p>
                <a
                  href={p.affiliateUrl}
                  target="_blank"
                  rel="nofollow sponsored noopener"
                  className="text-xs font-semibold text-accent mt-2 inline-block"
                >
                  VIEW →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

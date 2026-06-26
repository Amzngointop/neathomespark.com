import Link from "next/link";
import { Wind, Droplets, Feather, Sparkles, LayoutGrid, WashingMachine, Shirt } from "lucide-react";

const categories = [
  { label: "Vacuum Cleaners", href: "/best/vacuum-cleaners", icon: Wind },
  { label: "Mops & Floor Care", href: "/best/mops-floor-care", icon: Droplets },
  { label: "Microfiber & Dusters", href: "/best/microfiber-dusters", icon: Feather },
  { label: "Scrub Brushes", href: "/best/scrub-brushes", icon: Sparkles },
  { label: "Drawer & Cabinet", href: "/best/drawer-cabinet-organizers", icon: LayoutGrid },
  { label: "Laundry & Hampers", href: "/best/laundry-hampers", icon: WashingMachine },
  { label: "Closet & Wardrobe", href: "/best/closet-organizers", icon: Shirt },
];

export default function CategoryNav() {
  return (
    <section className="max-w-[1200px] mx-auto px-6 py-16">
      <div className="mb-8">
        <h2 className="font-serif text-[32px] font-bold italic text-[#1a1a1a]">Browse by Category</h2>
        <div style={{ width: 40, height: 3, background: "#3a7d44" }} className="mt-3" />
      </div>
      <div className="flex flex-wrap justify-center gap-6">
        {categories.map(({ label, href, icon: Icon }) => (
          <Link
            key={label}
            href={href}
            className="bg-white border border-[#e8e8e4] rounded-[2px] p-5 transition-shadow hover:shadow-[0_4px_16px_rgba(0,0,0,0.08)] w-full sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)]"
          >
            <Icon size={28} className="text-accent mb-3" />
            <p className="text-[15px] font-semibold text-[#1a1a1a]">{label}</p>
            <span className="text-[13px] text-accent">Read Guide →</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

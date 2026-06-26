import Link from "next/link";
import { guides } from "@/data/guides";
import { products } from "@/data/products";
import HorizontalProductCard from "@/components/HorizontalProductCard";

export default function GuideSidebar({ currentSlug }: { currentSlug: string }) {
  const others = guides.filter((g) => g.slug !== currentSlug).slice(0, 5);
  const topPicks = products.filter((p) => p.rank === 1).slice(0, 3);

  return (
    <div className="hidden lg:block w-[280px] flex-shrink-0 flex flex-col gap-6">
      <div className="border border-[#e8e8e8] rounded-[4px] p-4">
        <h4 className="label-uppercase mb-3">More Guides</h4>
        <ul className="flex flex-col gap-2.5">
          {others.map((g) => (
            <li key={g.slug}>
              <Link href={`/guides/${g.slug}`} className="text-sm text-[#333333] hover:text-accent leading-snug">
                {g.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="border border-[#e8e8e8] rounded-[4px] p-4">
        <h4 className="label-uppercase mb-3">Top Picks</h4>
        {topPicks.map((p) => (
          <HorizontalProductCard key={p.id} product={p} imageSize={70} />
        ))}
      </div>
    </div>
  );
}

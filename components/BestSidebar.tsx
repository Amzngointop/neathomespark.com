import Link from "next/link";
import { articles } from "@/data/articles";

export default function BestSidebar({ currentCategorySlug }: { currentCategorySlug: string }) {
  const others = articles.filter((a) => a.categorySlug !== currentCategorySlug).slice(0, 5);
  return (
    <div className="hidden lg:block w-[280px] flex-shrink-0">
      <div className="sticky top-[80px] border border-[#e8e8e8] rounded-[4px] p-5">
        <h4 className="label-uppercase mb-3">More Buying Guides</h4>
        <ul className="flex flex-col gap-2.5">
          {others.map((a) => (
            <li key={a.categorySlug}>
              <Link href={`/best/${a.categorySlug}`} className="text-sm text-[#333333] hover:text-accent leading-snug">
                {a.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

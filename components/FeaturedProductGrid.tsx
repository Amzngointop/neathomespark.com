import Link from "next/link";
import type { Product } from "@/data/products";
import ProductCard from "@/components/ProductCard";

export default function FeaturedProductGrid({
  title,
  products,
  seeAllHref,
}: {
  title: string;
  products: Product[];
  seeAllHref: string;
}) {
  return (
    <section className="max-w-7xl mx-auto px-4 md:px-6 py-14 border-t border-[#e8e8e8]">
      <div className="flex items-baseline justify-between flex-wrap gap-2 mb-4">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#767676]">Editor&apos;s Picks</span>
          <h2 className="font-serif text-[28px] font-bold text-[#111111] mt-1">{title}</h2>
        </div>
        <Link href={seeAllHref} className="text-[13px] font-semibold text-accent self-start">
          SEE ALL →
        </Link>
      </div>
      <div className="border-b border-[#e0e0e0] mb-6" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}

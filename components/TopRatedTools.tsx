import { getProductsByCategory } from "@/data/products";
import type { Product } from "@/data/products";

function TopProductCard({ product }: { product: Product }) {
  return (
    <div className="flex gap-4 bg-white border border-[#e8e8e4] rounded-[4px] p-4">
      <div
        style={{
          width: 140,
          height: 140,
          flexShrink: 0,
          background: "#f8f8f8",
          position: "relative",
          overflow: "hidden",
          borderRadius: "3px",
        }}
      >
        <img
          src={product.imageUrl}
          alt={product.name}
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
      <div className="flex flex-col min-w-0">
        {product.badge && (
          <span className="inline-block self-start text-[11px] uppercase font-semibold tracking-[0.06em] text-white bg-accent rounded-[2px] px-2 py-[3px] mb-2">
            {product.badge}
          </span>
        )}
        <h3 className="font-serif text-[17px] font-bold text-[#1a1a1a] leading-snug">{product.shortName}</h3>
        <p className="text-[14px] text-[#666666] leading-snug mt-1.5 line-clamp-2">{product.summary}</p>
        <a
          href={product.affiliateUrl}
          target="_blank"
          rel="nofollow sponsored noopener"
          className="text-[13px] font-semibold text-accent mt-auto pt-2"
        >
          View on Amazon →
        </a>
      </div>
    </div>
  );
}

export default function TopRatedTools() {
  const picks = [
    ...getProductsByCategory("vacuum-cleaners").slice(0, 2),
    ...getProductsByCategory("mops-floor-care").slice(0, 2),
    ...getProductsByCategory("microfiber-dusters").slice(0, 2),
    ...getProductsByCategory("drawer-cabinet-organizers").slice(0, 2),
  ];

  return (
    <section className="max-w-[1200px] mx-auto px-6 py-16 border-t border-[#e8e8e4]">
      <div className="mb-8">
        <h2 className="font-serif text-[36px] font-bold text-[#1a1a1a]">Top-Rated Cleaning Tools</h2>
        <p className="text-[15px] text-[#555555] mt-2">Hand-picked from thousands of Amazon reviews.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {picks.map((p) => (
          <TopProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}

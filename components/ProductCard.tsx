import type { Product } from "@/data/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="border border-[#e8e8e8] rounded-[4px] bg-white overflow-hidden hover:border-accent transition-colors duration-150 flex flex-col h-full">
      <div
        style={{
          width: "100%",
          paddingTop: "100%",
          position: "relative",
          background: "#f8f8f8",
          overflow: "hidden",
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
            objectPosition: "center",
          }}
        />
      </div>
      <div className="px-4 pt-3.5 pb-4 flex flex-col flex-1">
        {product.rank === 1 && product.badge && (
          <span className="inline-block self-start text-[10px] uppercase font-semibold tracking-[0.08em] text-accent bg-[#eef6f1] rounded-[2px] px-2 py-[3px]">
            {product.badge}
          </span>
        )}
        <h3 className="text-sm font-semibold text-[#111111] mt-2 leading-snug">{product.shortName}</h3>
        <p className="text-[13px] text-[#555555] leading-snug mt-1.5 line-clamp-2 flex-grow">{product.summary}</p>
        <a
          href={product.affiliateUrl}
          target="_blank"
          rel="nofollow sponsored noopener"
          className="btn-primary w-full mt-3.5"
        >
          View on Amazon
        </a>
      </div>
    </div>
  );
}

import type { Product } from "@/data/products";

export default function HorizontalProductCard({ product, imageSize = 90 }: { product: Product; imageSize?: number }) {
  return (
    <div className="flex gap-3 border-b border-[#e8e8e8] pb-4 mb-4 last:border-b-0 last:mb-0 last:pb-0 group">
      <div
        style={{
          width: imageSize,
          height: imageSize,
          flexShrink: 0,
          background: "#f8f8f8",
          borderRadius: "3px",
          position: "relative",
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
      <div className="flex flex-col justify-center min-w-0">
        <h4 className="text-[13px] font-semibold text-[#111111] group-hover:text-accent transition-colors">{product.shortName}</h4>
        <p className="text-xs text-[#555555] leading-snug mt-1 line-clamp-2">{product.summary}</p>
        <a
          href={product.affiliateUrl}
          target="_blank"
          rel="nofollow sponsored noopener"
          className="text-[13px] font-semibold text-accent mt-1.5"
        >
          VIEW →
        </a>
      </div>
    </div>
  );
}

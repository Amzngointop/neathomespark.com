import type { Product } from "@/data/products";

export default function ComparisonTable({ products }: { products: Product[] }) {
  return (
    <div className="overflow-x-auto border border-[#e8e8e8] rounded-[4px]">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-[#f5f5f5]">
            <th className="text-left px-4 py-3 border-b border-[#e8e8e8] font-semibold text-[#111111]">Product</th>
            <th className="text-left px-4 py-3 border-b border-[#e8e8e8] font-semibold text-[#111111]">Best For</th>
            <th className="text-left px-4 py-3 border-b border-[#e8e8e8] font-semibold text-[#111111]">Key Feature</th>
            <th className="text-left px-4 py-3 border-b border-[#e8e8e8] font-semibold text-[#111111]">Top Con</th>
            <th className="text-left px-4 py-3 border-b border-[#e8e8e8] font-semibold text-[#111111]">Amazon</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id} className="hover:bg-[#f9f9f9] border-b border-[#e8e8e8] last:border-b-0">
              <td className="px-4 py-3 text-[#111111] font-medium whitespace-nowrap">{p.shortName}</td>
              <td className="px-4 py-3 text-[#555555]">{p.bestFor}</td>
              <td className="px-4 py-3 text-[#555555]">{p.pros[0]}</td>
              <td className="px-4 py-3 text-[#555555]">{p.cons[0]}</td>
              <td className="px-4 py-3">
                <a
                  href={p.affiliateUrl}
                  target="_blank"
                  rel="nofollow sponsored noopener"
                  className="text-accent font-semibold whitespace-nowrap"
                >
                  VIEW →
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

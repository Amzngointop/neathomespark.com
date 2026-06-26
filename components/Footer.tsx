import Link from "next/link";
import { articles } from "@/data/articles";
import { guides } from "@/data/guides";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-[#e0e0e0] mt-16">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <span className="font-serif text-lg font-bold text-[#111111]">NeatHomeSpark</span>
          <p className="text-sm text-[#555555] mt-3 leading-relaxed">
            Editorial guides and product roundups for home cleaning tools and organization systems.
          </p>
        </div>
        <div>
          <h4 className="label-uppercase mb-3">Categories</h4>
          <ul className="flex flex-col gap-2">
            {articles.map((a) => (
              <li key={a.slug}>
                <Link href={`/best/${a.categorySlug}`} className="text-sm text-[#333333] hover:text-accent">
                  {a.category}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="label-uppercase mb-3">Guides</h4>
          <ul className="flex flex-col gap-2">
            {guides.slice(0, 6).map((g) => (
              <li key={g.slug}>
                <Link href={`/guides/${g.slug}`} className="text-sm text-[#333333] hover:text-accent">
                  {g.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="label-uppercase mb-3">Legal</h4>
          <ul className="flex flex-col gap-2">
            <li><Link href="/about" className="text-sm text-[#333333] hover:text-accent">About</Link></li>
            <li><Link href="/contact" className="text-sm text-[#333333] hover:text-accent">Contact</Link></li>
          </ul>
          <p className="text-xs text-[#767676] mt-4 leading-relaxed">
            NeatHomeSpark.com is a participant in the Amazon Services LLC Associates Program, an affiliate advertising program. As an Amazon Associate, we earn from qualifying purchases.
          </p>
        </div>
      </div>
      <div className="border-t border-[#e0e0e0] py-5">
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col md:flex-row justify-between gap-2 text-xs text-[#767676]">
          <span>© 2026 NeatHomeSpark.com. All rights reserved.</span>
          <span>Contact: info@neathomespark.com</span>
        </div>
      </div>
    </footer>
  );
}

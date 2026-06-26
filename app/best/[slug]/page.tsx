import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles } from "@/data/articles";
import { getProductsByCategory } from "@/data/products";
import { guides } from "@/data/guides";
import Breadcrumb from "@/components/Breadcrumb";
import AffiliateDisclosure from "@/components/AffiliateDisclosure";
import ComparisonTable from "@/components/ComparisonTable";
import BestSidebar from "@/components/BestSidebar";
import FaqAccordion from "@/components/FaqAccordion";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.categorySlug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((a) => a.categorySlug === slug);
  if (!article) return {};
  return {
    title: `${article.title} | NeatHomeSpark`,
    description: article.excerpt,
    openGraph: { title: article.title, description: article.excerpt },
  };
}

export default async function BestPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = articles.find((a) => a.categorySlug === slug);
  if (!article) notFound();

  const productList = getProductsByCategory(article.categorySlug);
  const relatedGuides = guides
    .filter((g) => g.category === article.category || g.category === "Organization" || g.category === "Cleaning Tips")
    .slice(0, 3);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: article.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <main className="max-w-7xl mx-auto px-4 md:px-6 py-10">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: article.category }]} />

      <h1 className="font-serif text-[32px] md:text-[40px] font-bold text-[#111111] mb-4">{article.title}</h1>
      <p className="text-[15px] text-[#333333] leading-relaxed max-w-3xl mb-4">{article.intro}</p>
      <div className="mb-8">
        <AffiliateDisclosure />
      </div>

      <div className="mb-10">
        <ComparisonTable products={productList} />
      </div>

      <div className="flex flex-col lg:flex-row gap-10">
        <div className="flex-1 min-w-0">
          {productList.map((product) => (
            <div key={product.id} className="flex flex-col md:flex-row gap-6 border-b border-[#e0e0e0] py-8 first:pt-0 last:border-b-0">
              <div
                style={{
                  width: "200px",
                  height: "200px",
                  flexShrink: 0,
                  background: "#f8f8f8",
                  borderRadius: "4px",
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
              <div className="flex-1">
                {product.badge && (
                  <span className="inline-block text-[10px] uppercase font-semibold tracking-[0.08em] text-accent bg-[#f0f7f4] rounded-[2px] px-[7px] py-[3px] mb-2">
                    {product.badge}
                  </span>
                )}
                <h3 className="text-xl font-semibold text-[#111111]">{product.name}</h3>
                <p className="text-sm text-[#333333] leading-relaxed mt-2">{product.summary}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  <ul className="flex flex-col gap-1.5">
                    {product.pros.map((pro, i) => (
                      <li key={i} className="text-sm text-[#333333] flex gap-2">
                        <span className="text-accent">✓</span>
                        {pro}
                      </li>
                    ))}
                  </ul>
                  <ul className="flex flex-col gap-1.5">
                    {product.cons.map((con, i) => (
                      <li key={i} className="text-sm text-[#555555] flex gap-2">
                        <span>×</span>
                        {con}
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="text-sm text-[#333333] mt-3">
                  <span className="font-semibold">Best For:</span> {product.bestFor}
                </p>
                <a
                  href={product.affiliateUrl}
                  target="_blank"
                  rel="nofollow sponsored noopener"
                  className="btn-primary inline-block mt-4"
                >
                  View on Amazon
                </a>
              </div>
            </div>
          ))}

          <div className="mt-10">
            <h2 className="font-serif text-2xl font-bold text-[#111111] mb-4">
              What to Look For in {article.category}
            </h2>
            <p className="text-sm text-[#333333] leading-relaxed">{article.whatToLookFor}</p>
          </div>

          <div className="mt-10">
            <h2 className="font-serif text-2xl font-bold text-[#111111] mb-4">Frequently Asked Questions</h2>
            <FaqAccordion faqs={article.faqs} />
          </div>

          <div className="mt-10">
            <h2 className="font-serif text-2xl font-bold text-[#111111] mb-4">Related Guides</h2>
            <ul className="flex flex-col gap-2">
              {relatedGuides.map((g) => (
                <li key={g.slug}>
                  <Link href={`/guides/${g.slug}`} className="text-sm font-semibold text-accent">
                    {g.title} →
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <BestSidebar currentCategorySlug={article.categorySlug} />
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </main>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { guides } from "@/data/guides";
import { products } from "@/data/products";
import Breadcrumb from "@/components/Breadcrumb";
import GuideSidebar from "@/components/GuideSidebar";
import FaqAccordion from "@/components/FaqAccordion";
import HorizontalProductCard from "@/components/HorizontalProductCard";

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = guides.find((g) => g.slug === slug);
  if (!guide) return {};
  return {
    title: `${guide.title} | NeatHomeSpark`,
    description: guide.excerpt,
    openGraph: { title: guide.title, description: guide.excerpt },
  };
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = guides.find((g) => g.slug === slug);
  if (!guide) notFound();

  const relatedProducts = products.filter((p) => p.rank === 1).slice(0, 3);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guide.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <main className="max-w-7xl mx-auto px-4 md:px-6 py-10">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Guides", href: "/guides" }, { label: guide.title }]} />

      <div className="flex flex-col lg:flex-row gap-10">
        <article className="flex-1 min-w-0 max-w-3xl">
          <h1 className="font-serif text-[32px] md:text-[38px] font-bold text-[#111111] mb-2">{guide.title}</h1>
          <p className="text-xs text-[#767676] uppercase tracking-[0.06em] mb-6">
            By NeatHomeSpark Editorial Team • Updated 2026
          </p>

          {guide.coverImage && (
            <div style={{ width: "100%", maxHeight: 460, overflow: "hidden", marginBottom: 32, borderRadius: 4 }}>
              <img
                src={guide.coverImage}
                alt={guide.title}
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
            </div>
          )}

          <div
            className="article-body text-[15px] text-[#333333] leading-[1.7] [&_h2]:font-serif [&_h2]:text-[24px] [&_h2]:font-bold [&_h2]:text-[#111111] [&_h2]:mt-8 [&_h2]:mb-3 [&_p]:mb-4 [&_a]:text-accent [&_a]:font-medium [&_blockquote]:border-l-4 [&_blockquote]:border-accent [&_blockquote]:pl-5 [&_blockquote]:italic [&_blockquote]:text-lg [&_blockquote]:my-6 [&_blockquote]:text-[#111111]"
            dangerouslySetInnerHTML={{ __html: guide.content }}
          />

          <div className="mt-10">
            <h2 className="font-serif text-2xl font-bold text-[#111111] mb-4">FAQ</h2>
            <FaqAccordion faqs={guide.faqs} />
          </div>

          <div className="mt-10">
            <h2 className="font-serif text-2xl font-bold text-[#111111] mb-4">Related Products</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {relatedProducts.map((p) => (
                <div key={p.id} className="border border-[#e8e8e8] rounded-[4px] p-4">
                  <HorizontalProductCard product={p} imageSize={70} />
                </div>
              ))}
            </div>
          </div>
        </article>

        <GuideSidebar currentSlug={guide.slug} />
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </main>
  );
}

import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";
import AffiliateDisclosure from "@/components/AffiliateDisclosure";

export const metadata: Metadata = {
  title: "About | NeatHomeSpark",
  description: "Learn about NeatHomeSpark's mission to help you find the right home cleaning and organization tools.",
};

export default function AboutPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 md:px-6 py-10">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "About" }]} />
      <h1 className="font-serif text-[32px] font-bold text-[#111111] mb-4">About NeatHomeSpark</h1>
      <p className="text-[15px] text-[#333333] leading-relaxed mb-4">
        NeatHomeSpark is an editorial site dedicated to helping readers choose the right cleaning tools and
        organization systems for their homes. We cover vacuums, mops, microfiber cloths, scrub brushes, and
        storage organizers, drawing on bestselling and highly rated products to build practical, comparison-driven
        buying guides.
      </p>
      <p className="text-[15px] text-[#333333] leading-relaxed mb-4">
        Our team researches consumer ratings, review volume, and practical ownership factors like weight,
        maintenance, and durability before featuring any product. We're based in Austin, Texas, and update our
        guides regularly to reflect new releases and changing consumer feedback.
      </p>
      <AffiliateDisclosure />
    </main>
  );
}

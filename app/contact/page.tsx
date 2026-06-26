import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "Contact | NeatHomeSpark",
  description: "Get in touch with the NeatHomeSpark editorial team.",
};

export default function ContactPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 md:px-6 py-10">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
      <h1 className="font-serif text-[32px] font-bold text-[#111111] mb-4">Contact Us</h1>
      <p className="text-[15px] text-[#333333] leading-relaxed mb-4">
        Have a question about one of our guides, or a product suggestion for a future roundup? We'd love to hear
        from you.
      </p>
      <p className="text-sm text-[#333333] mb-1"><strong>Email:</strong> info@neathomespark.com</p>
      <p className="text-sm text-[#333333]"><strong>Mailing Address:</strong> 412 Cedar Bluff Lane, Austin, TX 78701</p>
    </main>
  );
}

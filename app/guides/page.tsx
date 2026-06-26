import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen } from "lucide-react";
import { guides } from "@/data/guides";
import Breadcrumb from "@/components/Breadcrumb";
import SectionHeader from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "Cleaning & Organization Guides | NeatHomeSpark",
  description: "Expert guides on cleaning techniques, schedules, and home organization systems.",
};

export default function GuidesPage() {
  return (
    <main className="max-w-7xl mx-auto px-4 md:px-6 py-10">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Guides" }]} />
      <SectionHeader label="Cleaning Guides" title="Expert Cleaning & Organization Guides" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {guides.map((g) => (
          <Link key={g.slug} href={`/guides/${g.slug}`} className="group">
            <div
              style={{ aspectRatio: "16/9", background: "#e8e8e8" }}
              className="rounded-[4px] flex items-center justify-center overflow-hidden"
            >
              {g.coverImage ? (
                <img
                  src={g.coverImage}
                  alt={g.title}
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
              ) : (
                <BookOpen size={32} className="text-accent" />
              )}
            </div>
            <span className="label-uppercase mt-3 block">{g.category}</span>
            <h3 className="font-serif text-[17px] font-bold text-[#111111] mt-1 group-hover:text-accent transition-colors">
              {g.title}
            </h3>
            <p className="text-[13px] text-[#555555] mt-1.5 line-clamp-2">{g.excerpt}</p>
            <span className="text-xs font-semibold text-accent mt-2 inline-block">READ GUIDE →</span>
          </Link>
        ))}
      </div>
    </main>
  );
}

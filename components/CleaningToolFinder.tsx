"use client";

import { useState } from "react";
import { products } from "@/data/products";
import { articles } from "@/data/articles";
import HorizontalProductCard from "@/components/HorizontalProductCard";

const floorOptions = ["Hardwood", "Carpet", "Tile & Grout", "Mixed"];
const householdOptions = ["Solo", "Couple", "Family with kids", "Pet owner"];
const priorityOptions = ["Deep clean", "Quick daily clean", "Organization", "All-around"];

function resolveCategory(floor: string, household: string, priority: string): string {
  if (priority === "Organization") return "drawer-cabinet-organizers";
  if (household === "Pet owner") return "vacuum-cleaners";
  if (priority === "Quick daily clean") return "microfiber-dusters";
  if (floor === "Tile & Grout") return "scrub-brushes";
  if (floor === "Hardwood") return "mops-floor-care";
  if (floor === "Carpet") return "vacuum-cleaners";
  return "vacuum-cleaners";
}

export default function CleaningToolFinder() {
  const [floor, setFloor] = useState<string | null>(null);
  const [household, setHousehold] = useState<string | null>(null);
  const [priority, setPriority] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);

  const ready = floor && household && priority;

  const categorySlug = ready ? resolveCategory(floor, household, priority) : null;
  const article = categorySlug ? articles.find((a) => a.categorySlug === categorySlug) : null;
  const recommended = categorySlug
    ? products.filter((p) => p.categorySlug === categorySlug).sort((a, b) => a.rank - b.rank).slice(0, 2)
    : [];

  function pickButtonClass(selected: boolean) {
    return `border-[1.5px] rounded-[4px] px-5 py-3 text-sm font-medium transition-colors ${
      selected ? "border-accent bg-[#f0f7f4] text-accent" : "border-[#e0e0e0] text-[#333333] hover:border-accent"
    }`;
  }

  return (
    <section style={{ background: "#f5f5f0" }} className="py-14">
      <div className="max-w-4xl mx-auto px-4 md:px-6">
        <span className="label-uppercase">Cleaning Tool Finder</span>
        <h2 className="font-serif text-[28px] font-bold text-[#111111] mt-1 mb-8">
          Find the Right Cleaning Tool for Your Home
        </h2>

        <div className="mb-6">
          <p className="text-sm font-semibold text-[#111111] mb-3">1. What's your main floor type?</p>
          <div className="flex flex-wrap gap-3">
            {floorOptions.map((opt) => (
              <button key={opt} onClick={() => { setFloor(opt); setShowResult(false); }} className={pickButtonClass(floor === opt)}>
                {opt}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <p className="text-sm font-semibold text-[#111111] mb-3">2. What's your household like?</p>
          <div className="flex flex-wrap gap-3">
            {householdOptions.map((opt) => (
              <button key={opt} onClick={() => { setHousehold(opt); setShowResult(false); }} className={pickButtonClass(household === opt)}>
                {opt}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-8">
          <p className="text-sm font-semibold text-[#111111] mb-3">3. What's your top priority?</p>
          <div className="flex flex-wrap gap-3">
            {priorityOptions.map((opt) => (
              <button key={opt} onClick={() => { setPriority(opt); setShowResult(false); }} className={pickButtonClass(priority === opt)}>
                {opt}
              </button>
            ))}
          </div>
        </div>

        <button
          disabled={!ready}
          onClick={() => setShowResult(true)}
          className="btn-primary disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Find My Tools
        </button>

        {showResult && article && (
          <div
            className="mt-8 bg-white border border-[#e8e8e8] rounded-[4px] p-6"
            style={{ animation: "fadeIn 600ms ease-out" }}
          >
            <p className="label-uppercase">We Recommend</p>
            <h3 className="font-serif text-xl font-bold text-[#111111] mt-1 mb-4">{article.title}</h3>
            <div>
              {recommended.map((p) => (
                <HorizontalProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

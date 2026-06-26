"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { Faq } from "@/data/articles";

export default function FaqAccordion({ faqs }: { faqs: Faq[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="border border-[#e0e0e0] rounded-[4px] divide-y divide-[#e0e0e0]">
      {faqs.map((faq, i) => (
        <div key={i}>
          <button
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            className="w-full flex items-center justify-between px-4 py-4 text-left"
          >
            <span className="text-sm font-semibold text-[#111111] pr-4">{faq.question}</span>
            <ChevronDown
              size={18}
              className={`text-accent flex-shrink-0 transition-transform ${openIndex === i ? "rotate-180" : ""}`}
            />
          </button>
          {openIndex === i && (
            <div className="px-4 pb-4">
              <p className="text-sm text-[#555555] leading-relaxed">{faq.answer}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

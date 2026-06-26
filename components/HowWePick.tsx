import { CheckCircle2, Star, BookOpen } from "lucide-react";

const points = [
  { icon: CheckCircle2, title: "Amazon Best Sellers Only", text: "We only include products with strong, consistent sales volume on Amazon." },
  { icon: Star, title: "Top Consumer Ratings", text: "Every pick carries strong verified purchase scores from real buyers." },
  { icon: BookOpen, title: "Editorial Independence", text: "Our recommendations are never influenced by paid placement." },
];

export default function HowWePick() {
  return (
    <section className="py-14 border-t border-[#e8e8e8]">
      <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-[60%_40%] gap-12">
        <div>
          <h2 className="font-serif text-[26px] font-bold text-[#111111] mb-4">How We Choose Cleaning Tools</h2>
          <p className="text-[15px] text-[#333333] leading-[1.75] mb-4">
            Every product featured on NeatHomeSpark starts as a bestseller or top-rated listing on Amazon. We
            cross-reference consumer ratings and the volume of verified reviews before a product earns a spot in
            any roundup.
          </p>
          <p className="text-[15px] text-[#333333] leading-[1.75] mb-4">
            We also weigh practical factors that ratings alone don&apos;t capture — weight, ease of cleaning, the
            ongoing cost of replacement parts, and how a product performs across different floor types or home
            sizes.
          </p>
          <p className="text-[15px] text-[#333333] leading-[1.75] mb-4">
            Our editorial team updates rankings periodically to reflect new releases and changes in consumer
            feedback, so the picks you see represent current, real-world consensus rather than a one-time review.
          </p>
          <div className="border-l-[3px] border-[#e0e0e0] pl-4 mt-6">
            <p className="text-xs italic text-[#888888] leading-relaxed">
              NeatHomeSpark is reader-supported. When you buy through our links, we may earn a commission at no
              extra cost to you.
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-6">
          {points.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex gap-3.5 items-start">
              <Icon size={22} className="text-accent flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="text-[15px] font-semibold text-[#111111]">{title}</h4>
                <p className="text-[13px] text-[#555555] mt-1 leading-relaxed">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

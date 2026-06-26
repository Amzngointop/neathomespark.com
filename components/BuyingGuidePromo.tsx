import Link from "next/link";

export default function BuyingGuidePromo() {
  return (
    <section style={{ background: "#f5f5f0" }} className="py-16">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="max-w-2xl">
          <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-accent">Buying Guide</span>
          <h2 className="font-serif text-[28px] font-bold text-[#1a1a1a] mt-2 leading-[1.3]">
            How to Choose the Right Vacuum for Your Home
          </h2>
          <p className="text-[15px] text-[#555555] leading-[1.7] mt-3">
            The right vacuum depends on your flooring, your home&apos;s layout, and how much weight you want to
            carry around. Weigh suction power, filtration, and cordless runtime against your actual cleaning
            habits before buying. Our full guide breaks down every option in detail.
          </p>
          <Link href="/guides/how-to-choose-vacuum-cleaner" className="btn-outline-dark inline-block mt-5">
            Read the Guide
          </Link>
        </div>
      </div>
    </section>
  );
}

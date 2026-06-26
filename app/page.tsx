import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import CategoryNav from "@/components/CategoryNav";
import TopRatedTools from "@/components/TopRatedTools";
import ExpertOpinions from "@/components/ExpertOpinions";
import FindCleaningSolution from "@/components/FindCleaningSolution";
import BuyingGuidePromo from "@/components/BuyingGuidePromo";
import LatestGuides from "@/components/LatestGuides";
import HowWePick from "@/components/HowWePick";

export default function Home() {
  return (
    <main>
      <Hero />
      <Marquee />
      <CategoryNav />
      <TopRatedTools />
      <ExpertOpinions />
      <FindCleaningSolution />
      <BuyingGuidePromo />
      <LatestGuides />
      <HowWePick />
    </main>
  );
}

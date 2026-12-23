import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import DevelopersStrip from "@/components/DevelopersStrip";
import FeaturedProjects from "@/components/FeaturedProjects";
import Markets from "@/components/Markets";
import MarketInsights from "@/components/MarketInsights";
import Awards from "@/components/Awards";
import ConsultationBanner from "@/components/ConsultationBanner";
import WhyInvestoXpert from "@/components/WhyInvestoXpert";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <DevelopersStrip />
      <FeaturedProjects />
      <Markets />
      <MarketInsights />
      <Awards />
      <ConsultationBanner />
      <WhyInvestoXpert />
    </main>
  );
}
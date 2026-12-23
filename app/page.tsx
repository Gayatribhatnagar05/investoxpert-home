import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import DevelopersStrip from "@/components/DevelopersStrip";
import FeaturedProjects from "@/components/FeaturedProjects";
import Markets from "@/components/Markets";
import MarketInsights from "@/components/MarketInsights";
import Awards from "@/components/Awards";
import ConsultationBanner from "@/components/ConsultationBanner";
import WhyInvestoXpert from "@/components/WhyInvestoXpert";
import Presence from "@/components/Presence";
import Testimonials from "@/components/Testimonials";
import PastEvents from "@/components/PastEvents";
import Journey from "@/components/Journey";
import Values from "@/components/Values";
import CtaBanner from "@/components/CtaBanner";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";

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
      <Presence />
      <Testimonials />
      <PastEvents />
      <Journey />
      <Values />
      <CtaBanner />
      <Faq />
      <Footer />
    </main>
  );
}
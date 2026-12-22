import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import DevelopersStrip from "@/components/DevelopersStrip";
import FeaturedProjects from "@/components/FeaturedProjects";
import Markets from "@/components/Markets";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <DevelopersStrip />
      <FeaturedProjects />
      <Markets />
    </main>
  );
}
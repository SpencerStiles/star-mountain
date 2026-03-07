import Hero from "@/components/Hero";
import PhilosophyStrip from "@/components/PhilosophyStrip";
import OriginStory from "@/components/OriginStory";
import Pillars from "@/components/Pillars";
import ProductShowcase from "@/components/ProductShowcase";
import DistributionMap from "@/components/DistributionMap";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <PhilosophyStrip />
      <OriginStory />
      <Pillars />
      <ProductShowcase />
      <DistributionMap />
      <Contact />
      <Footer />
    </main>
  );
}

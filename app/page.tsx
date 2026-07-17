import Hero from "@/components/Hero";
import LiveTicker from "@/components/LiveTicker";
import Comparativa from "@/components/Comparativa";
import PilaresStack from "@/components/PilaresStack";
import ProgramasCarousel from "@/components/ProgramasCarousel";
import Planes from "@/components/Planes";
import TestimonioHero from "@/components/TestimonioHero";
import Consecuencias from "@/components/Consecuencias";
import FAQTabs from "@/components/FAQTabs";
import CTAFinal from "@/components/CTAFinal";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <main>
      <Hero />
      <LiveTicker />
      <Comparativa />
      <PilaresStack />
      <ProgramasCarousel />
      <Planes />
      <TestimonioHero />
      <Consecuencias />
      <FAQTabs />
      <CTAFinal />
      <Footer />
    </main>
  );
}

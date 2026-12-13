import Header from "@/components/Header";
import DotNav from "@/components/DotNav";
import Hero from "@/components/Hero";
import Philosophy from "@/components/Philosophy";
import TargetAudience from "@/components/TargetAudience";
import Process from "@/components/Process";
import Schwerpunkte from "@/components/Schwerpunkte";
import CoachHub from "@/components/CoachHub";
import AboutMe from "@/components/AboutMe";
import Gallery from "@/components/Gallery";
import OutdoorTraining from "@/components/OutdoorTraining";
import OutdoorQuote from "@/components/OutdoorQuote";
import Pricing from "@/components/Pricing";
import { Testimonials } from "@/components/Testimonials";

import CallToAction from "@/components/CallToAction";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import StickyMobileCta from "@/components/StickyMobileCta";

const Index = () => {
  return (
    <div className="min-h-screen">
      <SEOHead
  title="Personal Trainer Augsburg | Jakob Neumann Training"
  description="Personal Training in Augsburg: Kraft aufbauen, Haltung und Rücken stärken, gerade wenn du viel sitzt. Einzelsessions im JohnReed, Trainingsplan in der App."
  canonical="https://www.jakob-neumann.net/"
/>
      <Header />
      <DotNav />
      <main>
        <Hero />
        <Philosophy />
        <TargetAudience />
        <Schwerpunkte />
        <Process />
        <AboutMe />
        <Gallery />
        <CoachHub />
        {/* <OutdoorTraining /> */}
        {/* <OutdoorQuote /> */}
        <Testimonials />
        <Pricing />
        
        <CallToAction />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <StickyMobileCta />
    </div>
  );
};

export default Index;

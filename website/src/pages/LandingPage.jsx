import { useEffect } from "react";
import Hero from "../components/sections/Hero.jsx";
import TrustedBy from "../components/sections/TrustedBy.jsx";
import Stats from "../components/sections/Stats.jsx";
import FeatureHighlights from "../components/sections/FeatureHighlights.jsx";
import HowItWorks from "../components/sections/HowItWorks.jsx";
import Testimonials from "../components/sections/Testimonials.jsx";
import FAQ from "../components/sections/FAQ.jsx";
import Newsletter from "../components/sections/Newsletter.jsx";
import CTASection from "../components/sections/CTASection.jsx";

export default function LandingPage() {
  useEffect(() => {
    document.title = "YouTube AI Platform — Learn from any video with AI";
  }, []);

  return (
    <>
      <Hero />
      <TrustedBy />
      <Stats />
      <FeatureHighlights />
      <HowItWorks />
      <Testimonials />
      <FAQ />
      <Newsletter />
      <CTASection />
    </>
  );
}

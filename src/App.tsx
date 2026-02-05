import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { InteractiveAudit } from "./components/InteractiveAudit";
import { WhatWeAssess } from "./components/WhatWeAssess";
import { ResultsShowcase } from "./components/ResultsShowcase";
import { TrustSection } from "./components/TrustSection";
import { ServiceTiers } from "./components/ServiceTiers";
import { ContentHub } from "./components/ContentHub";
import { ExitIntentPopup } from "./components/ExitIntentPopup";
import { StickyCTA } from "./components/StickyCTA";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="pt-20">
        {" "}
        {/* Add padding for fixed navbar */}
        <Hero />
        <InteractiveAudit />
        <WhatWeAssess />
        <ResultsShowcase />
        <TrustSection />
        <ServiceTiers />
        <ContentHub />
      </div>
      <Footer />
      <ExitIntentPopup />
      <StickyCTA />
    </div>
  );
}

"use client";

import { useState } from "react";
import { CONTACT_AREA_OPTIONS } from "@/data/abhigyanData";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { FrameworkPillarsSection } from "@/components/sections/FrameworkPillarsSection";
import { ProgrammesSection } from "@/components/sections/ProgrammesSection";
import { DomainsSection } from "@/components/sections/DomainsSection";
import { MethodologySection } from "@/components/sections/MethodologySection";
import { LeadershipSection } from "@/components/sections/LeadershipSection";
import { MeraPathSection } from "@/components/sections/MeraPathSection";
import { ContactSection } from "@/components/sections/ContactSection";

export function AbhigyanLanding() {
  const [highlightedPillarId, setHighlightedPillarId] = useState<string | null>(
    null
  );
  const [programmeFilterId, setProgrammeFilterId] = useState<string | null>(
    null
  );
  const [contactInterest, setContactInterest] = useState<string>(
    CONTACT_AREA_OPTIONS[0]
  );

  const handleNavigateToPillar = (pillarId: string) => {
    setHighlightedPillarId(pillarId);
    setProgrammeFilterId(null);
    requestAnimationFrame(() => {
      const target = document.getElementById(`pillar-${pillarId}`);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  };

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-xl focus:bg-[#2469B5] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        <HeroSection onSelectPillar={handleNavigateToPillar} />
        <AboutSection />
        <FrameworkPillarsSection
          activePillarId={highlightedPillarId}
          onSelectPillar={handleNavigateToPillar}
        />
        <ProgrammesSection
          highlightedPillarId={highlightedPillarId}
          selectedPillarFilter={programmeFilterId}
          onChangeFilter={(id) => {
            setProgrammeFilterId(id);
            setHighlightedPillarId(id);
          }}
          onEnquireInterest={(interest) => setContactInterest(interest)}
        />
        <DomainsSection
          onEnquireInterest={(interest) => setContactInterest(interest)}
        />
        <MethodologySection />
        <LeadershipSection />
        <MeraPathSection />
        <ContactSection
          areaOfInterest={contactInterest}
          onChangeAreaOfInterest={setContactInterest}
        />
      </main>

      <Footer onSelectPillar={handleNavigateToPillar} />
    </div>
  );
}

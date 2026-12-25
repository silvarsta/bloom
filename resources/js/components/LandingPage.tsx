"use client";

import { useState } from "react";
import { LandingNavigation } from "@/components/LandingNavigation";
import { HeroSection } from "@/components/HeroSection";
import { RibbonJourney } from "@/components/RibbonJourney";
import { BouquetScrollTimeline } from "@/components/BouquetScrollTimeline";
import { BouquetStyleGallery } from "@/components/BouquetStyleGallery";
import { InspirationWall } from "@/components/InspirationWall";
import { FlowerFeelingsSection } from "@/components/FlowerFeelingsSection";
import { FinalBloomSection } from "@/components/FinalBloomSection";
import { LandingFooter } from "@/components/LandingFooter";
import {
  FlowerGuideModal,
  StudioModalContext,
  StudioPreviewModal,
} from "@/components/StudioPreviewModal";

export function LandingPage() {
  const [studioOpen, setStudioOpen] = useState(false);
  const [studioContext, setStudioContext] = useState<StudioModalContext | null>(
    null
  );
  const [guideOpen, setGuideOpen] = useState(false);

  const handleOpenStudio = (context?: StudioModalContext) => {
    setStudioContext(context ?? { source: "Bloom Studio" });
    setStudioOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FFFCF6] text-[#40343F]">
      <LandingNavigation
        onOpenStudio={handleOpenStudio}
        onOpenGuide={() => setGuideOpen(true)}
      />

      <main>
        {/* Section 01 — The Suspended Bouquet */}
        <HeroSection
          onOpenStudio={handleOpenStudio}
          onOpenGuide={() => setGuideOpen(true)}
        />

        {/* Ribbon Journey bridge: Hero -> Bloom in Motion */}
        <div className="bg-[#FFFCF6] -mt-8 pb-6 relative z-20">
          <RibbonJourney variant="hero-to-assembly" />
        </div>

        {/* Section 02 — Bloom in Motion (Scroll-driven 3D bouquet assembly) */}
        <BouquetScrollTimeline onOpenStudio={handleOpenStudio} />

        {/* Section 03 — Find Your Floral Style */}
        <BouquetStyleGallery onOpenStudio={handleOpenStudio} />

        {/* Ribbon Journey bridge: Style Gallery -> Inspiration Wall */}
        <div className="bg-gradient-to-b from-[#FFFCF6] to-[#F7F1E7] py-2">
          <RibbonJourney variant="style-to-wall" />
        </div>

        {/* Section 04 — The Inspiration Wall */}
        <InspirationWall onOpenStudio={handleOpenStudio} />

        {/* Section 05 — Flowers for Your Feelings */}
        <FlowerFeelingsSection onOpenStudio={handleOpenStudio} />

        {/* Section 06 — Your Turn to Bloom */}
        <FinalBloomSection onOpenStudio={handleOpenStudio} />
      </main>

      <LandingFooter
        onOpenStudio={handleOpenStudio}
        onOpenGuide={() => setGuideOpen(true)}
      />

      {/* Honest Prototype Studio Entry & Flower Guide Modals */}
      <StudioPreviewModal
        open={studioOpen}
        context={studioContext}
        onClose={() => setStudioOpen(false)}
      />
      <FlowerGuideModal
        open={guideOpen}
        onClose={() => setGuideOpen(false)}
        onOpenStudio={handleOpenStudio}
      />
    </div>
  );
}

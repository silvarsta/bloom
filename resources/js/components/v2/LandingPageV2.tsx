"use client";

import { useState } from "react";
import { LandingNavigation } from "@/components/LandingNavigation";
import { HeroSectionV2 } from "@/components/v2/HeroSectionV2";
import {
  AtelierSeamTransition,
  BotanicalStemTransition,
  PaperFoldTransition,
} from "@/components/v2/OrganicTransitions";
import { BouquetScrollTimelineV2 } from "@/components/v2/BouquetScrollTimelineV2";
import { BouquetStyleGallery } from "@/components/BouquetStyleGallery";
import { InspirationWall } from "@/components/InspirationWall";
import { FlowerFeelingsSection } from "@/components/FlowerFeelingsSection";
import { ClosingBloomV2 } from "@/components/v2/ClosingBloomV2";
import { LandingFooter } from "@/components/LandingFooter";
import {
  FlowerGuideModal,
  StudioModalContext,
  StudioPreviewModal,
} from "@/components/StudioPreviewModal";
import { VersionSwitcher } from "@/components/VersionSwitcher";

/**
 * Bloom in Motion — V2 (Refined Creative Direction)
 * Preserves V1 untouched at /v1 for side-by-side comparison.
 */
export function LandingPageV2() {
  const [studioOpen, setStudioOpen] = useState(false);
  const [studioContext, setStudioContext] = useState<StudioModalContext | null>(
    null
  );
  const [guideOpen, setGuideOpen] = useState(false);

  const handleOpenStudio = (context?: StudioModalContext) => {
    setStudioContext(context ?? { source: "Bloom Studio V2" });
    setStudioOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FFFCF6] text-[#40343F]">
      <LandingNavigation
        onOpenStudio={handleOpenStudio}
        onOpenGuide={() => setGuideOpen(true)}
      />

      <main>
        {/* Priority 1: Full-Bleed Exploded Bouquet Art Installation */}
        <HeroSectionV2
          onOpenStudio={handleOpenStudio}
          onOpenGuide={() => setGuideOpen(true)}
        />

        {/* Priority 3: Layered Paper Reveal + Extending Eucalyptus Stem */}
        <PaperFoldTransition />

        {/* Priority 2: Unboxed Continuous 5-Stage Bloom in Motion + Director's Storyboard */}
        <BouquetScrollTimelineV2 onOpenStudio={handleOpenStudio} />

        {/* Priority 3: Tonal Atelier Horizon + Extending Ivory Tulip */}
        <BotanicalStemTransition />

        {/* Priority 4: Preserved & Refined Editorial Style Gallery */}
        <BouquetStyleGallery onOpenStudio={handleOpenStudio} />

        {/* Priority 3: Pressed-Flower Editorial Seam */}
        <AtelierSeamTransition />

        {/* Priority 4: Preserved & Refined Inspiration Wall */}
        <InspirationWall onOpenStudio={handleOpenStudio} />

        {/* Priority 4: Preserved & Refined Flowers for Your Feelings */}
        <FlowerFeelingsSection onOpenStudio={handleOpenStudio} />

        {/* Priority 5: Photorealistic Folded Paper + Botanical + Satin Ribbon Closing */}
        <ClosingBloomV2 onOpenStudio={handleOpenStudio} />
      </main>

      <LandingFooter
        onOpenStudio={handleOpenStudio}
        onOpenGuide={() => setGuideOpen(true)}
      />

      <VersionSwitcher current="v2" />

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

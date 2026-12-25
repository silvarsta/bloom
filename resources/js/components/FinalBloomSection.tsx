"use client";

import { ArrowUpRight, Compass } from "lucide-react";
import { BOTANICAL_ASSETS } from "@/data/bloomData";
import { RibbonJourney } from "@/components/RibbonJourney";

interface FinalBloomSectionProps {
  onOpenStudio: (context?: { source?: string; preset?: string }) => void;
}

export function FinalBloomSection({ onOpenStudio }: FinalBloomSectionProps) {
  return (
    <section
      aria-labelledby="final-bloom-heading"
      className="relative w-full overflow-hidden bg-[#F7F1E7] pt-12 pb-20 sm:pb-28"
    >
      {/* Closing Ribbon Journey silk motif */}
      <RibbonJourney variant="closing-flourish" className="mb-6" />

      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-14">
        {/* Large wrapping-paper-inspired folded sculptural canvas */}
        <div className="relative overflow-hidden rounded-[36px] sm:rounded-[48px] bg-[#FFFCF6] border border-[#40343F]/10 px-6 py-16 sm:px-12 sm:py-24 lg:px-20 lg:py-28 shadow-[0_32px_70px_-34px_rgba(64,52,63,0.18)]">
          {/* Sculptural layered wrapping-paper geometric folds */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -bottom-28 h-[340px] w-[380px] rotate-[-14deg] rounded-[56px] bg-[#F5DCE5]/70"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-[330px] w-[380px] rotate-[16deg] rounded-[56px] bg-[#CED9B7]/40"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-[16%] -bottom-32 h-[260px] w-[300px] rotate-[9deg] rounded-[48px] bg-[#F7E6A9]/38"
          />

          {/* Overlapping photorealistic botanical elements framing outer corners cleanly */}
          <img
            src={BOTANICAL_ASSETS.eucalyptusSprig.fallbackPath}
            alt=""
            loading="lazy"
            aria-hidden="true"
            width={320}
            height={426}
            className="pointer-events-none hidden lg:block absolute -left-14 -top-6 w-[185px] xl:w-[215px] -rotate-[22deg] opacity-88 drop-shadow-[0_18px_24px_rgba(64,52,63,0.10)]"
          />
          <img
            src={BOTANICAL_ASSETS.blushPeony.fallbackPath}
            alt=""
            loading="lazy"
            aria-hidden="true"
            width={320}
            height={426}
            className="pointer-events-none hidden lg:block absolute -right-10 -bottom-6 w-[185px] xl:w-[220px] rotate-[16deg] opacity-90 drop-shadow-[0_18px_24px_rgba(64,52,63,0.12)]"
          />
          <img
            src={BOTANICAL_ASSETS.ivoryTulip.fallbackPath}
            alt=""
            loading="lazy"
            aria-hidden="true"
            width={260}
            height={346}
            className="pointer-events-none hidden xl:block absolute right-[6%] -top-10 w-[135px] rotate-[26deg] opacity-85"
          />

          {/* Central editorial closing message */}
          <div className="relative z-10 mx-auto max-w-[660px] text-center">
            <p className="text-[0.74rem] uppercase tracking-[0.22em] text-[#9C657A]">
              06 — <span lang="en">Your Turn to Bloom</span>
            </p>
            <h2
              id="final-bloom-heading"
              lang="en"
              className="mt-4 font-editorial text-[2.9rem] sm:text-[4rem] lg:text-[4.8rem] font-normal leading-[0.96] tracking-[-0.025em] text-[#40343F]"
            >
              Every petal holds{" "}
              <span className="italic text-[#9C657A]">your story.</span>
            </h2>
            <p className="mt-5 text-[0.98rem] sm:text-[1.06rem] leading-relaxed text-[#6B5B69]">
              Pilih tangkai segar, lipatan kertas matte Korea, hingga pita satin dan sepucuk kartu ucapan — rangkai buket yang benar-benar personal di Bloom Studio.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={() =>
                  onOpenStudio({ source: "Section 06 — Kreasikan Buketmu" })
                }
                className="bloom-cta-primary w-full sm:w-auto cursor-pointer"
              >
                <span>Kreasikan Buketmu</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#inspirasi"
                className="bloom-cta-secondary w-full sm:w-auto"
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>Jelajahi Dinding Inspirasi</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

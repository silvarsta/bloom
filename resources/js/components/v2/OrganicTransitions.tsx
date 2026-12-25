"use client";

import { BOTANICAL_ASSETS } from "@/data/bloomData";

/**
 * V2 Priority 3 — Intentional Organic Section Transitions
 * Replaces repetitive flat wave dividers with layered paper reveals,
 * extending botanical stems, and tonal atelier shifts.
 */

export function PaperFoldTransition() {
  return (
    <div
      aria-hidden="true"
      className="relative z-20 w-full overflow-visible bg-[#FFFCF6] select-none"
    >
      {/* Layered angled florist paper reveal transitioning Ivory -> Warm Alabaster */}
      <div className="relative h-24 sm:h-32 w-full overflow-hidden">
        <div
          className="absolute inset-0 bg-[#EFE6D8]/65"
          style={{
            clipPath: "polygon(0 68%, 38% 24%, 76% 48%, 100% 18%, 100% 100%, 0 100%)",
          }}
        />
        <div
          className="absolute inset-0 bg-[#F7F1E7]"
          style={{
            clipPath: "polygon(0 46%, 46% 80%, 82% 28%, 100% 54%, 100% 100%, 0 100%)",
          }}
        />
      </div>

      {/* Photorealistic eucalyptus stem extending organically across the section seam */}
      <img
        src={BOTANICAL_ASSETS.eucalyptusSprig.fallbackPath}
        alt=""
        loading="lazy"
        width={260}
        height={346}
        className="pointer-events-none hidden md:block absolute right-[6%] -top-16 w-[145px] lg:w-[175px] rotate-[34deg] opacity-90 drop-shadow-[0_18px_24px_rgba(64,52,63,0.10)]"
      />
    </div>
  );
}

export function BotanicalStemTransition() {
  return (
    <div
      aria-hidden="true"
      className="relative z-20 w-full overflow-visible bg-[#F7F1E7] select-none"
    >
      <div className="relative h-20 sm:h-28 w-full overflow-hidden">
        <div
          className="absolute inset-0 bg-[#FFFCF6]"
          style={{
            clipPath: "ellipse(72% 100% at 50% 100%)",
          }}
        />
      </div>

      {/* Creamy ivory tulip extending gently across the horizon from Bloom in Motion -> Style Gallery */}
      <img
        src={BOTANICAL_ASSETS.ivoryTulip.fallbackPath}
        alt=""
        loading="lazy"
        width={220}
        height={293}
        className="pointer-events-none hidden md:block absolute left-[5%] -top-20 w-[115px] lg:w-[140px] -rotate-[22deg] opacity-92 drop-shadow-[0_16px_22px_rgba(64,52,63,0.10)]"
      />
    </div>
  );
}

export function AtelierSeamTransition() {
  return (
    <div
      aria-hidden="true"
      className="relative z-20 w-full overflow-visible bg-gradient-to-b from-[#FFFCF6] to-[#F7F1E7] py-10 sm:py-14 select-none"
    >
      <div className="mx-auto flex max-w-[1380px] items-center gap-6 px-6 sm:px-10 lg:px-16">
        <span className="h-px flex-1 bg-[#40343F]/12" />
        <span className="font-editorial italic text-[1.15rem] text-[#9C657A]">
          Kurasi Atelier · Moodboard
        </span>
        <span className="h-px flex-1 bg-[#40343F]/12" />
      </div>

      {/* Loose dusty pink rose bridging Style Gallery into Inspiration Wall */}
      <img
        src={BOTANICAL_ASSETS.dustyRose.fallbackPath}
        alt=""
        loading="lazy"
        width={220}
        height={293}
        className="pointer-events-none hidden lg:block absolute right-[7%] -top-14 w-[125px] rotate-[24deg] opacity-92 drop-shadow-[0_18px_24px_rgba(64,52,63,0.12)]"
      />
    </div>
  );
}

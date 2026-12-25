"use client";

import { BOTANICAL_ASSETS } from "@/data/bloomData";

interface HeroFallbackProps {
  /** True while WebGL is mounting; false when permanently displaying fallback */
  isProgressivePlaceholder?: boolean;
  /** Hides smoothly once the 3D scene has painted its first frame */
  hidden?: boolean;
}

/**
 * Progressive LCP Hero visual & graceful WebGL / reduced-motion fallback.
 * Renders immediately with fetchpriority="high" so the hero is meaningful on frame 1.
 */
export function HeroSceneFallback({
  isProgressivePlaceholder = false,
  hidden = false,
}: HeroFallbackProps) {
  return (
    <div
      aria-hidden={isProgressivePlaceholder ? true : undefined}
      className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-700 ${
        hidden ? "opacity-0" : "opacity-100"
      }`}
    >
      {/* Subtle porcelain radial atelier light */}
      <div
        className="absolute h-[520px] w-[520px] md:h-[680px] md:w-[680px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(245,220,229,0.34) 0%, rgba(247,230,169,0.14) 44%, rgba(255,252,246,0) 72%)",
        }}
      />

      {/* Surrounding suspended botanical stems positioned in editorial negative space around center bouquet */}
      <img
        src={BOTANICAL_ASSETS.eucalyptusSprig.fallbackPath}
        alt=""
        width={420}
        height={560}
        className="float-ambient-delayed hidden lg:block absolute left-[24%] top-[8%] w-[195px] -rotate-14 opacity-88 drop-shadow-[0_24px_30px_rgba(64,52,63,0.10)]"
      />
      <img
        src={BOTANICAL_ASSETS.ivoryTulip.fallbackPath}
        alt=""
        width={380}
        height={507}
        className="float-ambient hidden lg:block absolute right-[24%] top-[7%] w-[155px] rotate-[16deg] opacity-90 drop-shadow-[0_24px_30px_rgba(64,52,63,0.10)]"
      />
      <img
        src={BOTANICAL_ASSETS.dustyRose.fallbackPath}
        alt=""
        width={380}
        height={507}
        className="float-ambient-delayed hidden lg:block absolute left-[25%] bottom-[14%] w-[155px] rotate-[-18deg] opacity-92 drop-shadow-[0_26px_32px_rgba(64,52,63,0.12)]"
      />
      <img
        src={BOTANICAL_ASSETS.blushPeony.fallbackPath}
        alt=""
        width={380}
        height={507}
        className="float-ambient hidden lg:block absolute right-[24%] bottom-[16%] w-[170px] rotate-[14deg] opacity-92 drop-shadow-[0_26px_32px_rgba(64,52,63,0.12)]"
      />

      {/* Main LCP signature suspended bouquet */}
      <img
        src={BOTANICAL_ASSETS.heroBouquet.fallbackPath}
        alt="Buket signature Bloom Studio berisi mawar dusty pink, peony blush, tulip gading, dan eucalyptus dalam balutan kertas matte ivory dan pink dengan pita satin biru pucat"
        fetchPriority="high"
        width={768}
        height={1024}
        className="relative z-10 mt-10 md:mt-4 w-[285px] sm:w-[370px] md:w-[430px] lg:w-[490px] max-h-[76vh] object-contain drop-shadow-[0_36px_48px_rgba(64,52,63,0.16)]"
      />
    </div>
  );
}

interface AssemblyFallbackProps {
  activeChapter: number;
  progress: number;
}

/**
 * 2.5D layered fallback for Section 02 (Bloom in Motion) when WebGL is unavailable
 * or when prefers-reduced-motion is active. Clearly communicates all 5 assembly stages.
 */
export function AssemblySceneFallback({
  activeChapter,
  progress,
}: AssemblyFallbackProps) {
  const gather = Math.min(1, Math.max(0, (progress - 0.16) / 0.28));
  const wrap = Math.min(1, Math.max(0, (progress - 0.44) / 0.24));
  const finish = Math.min(1, Math.max(0, (progress - 0.72) / 0.22));

  const spread = 1 - gather;

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
      {/* Studio light backdrop */}
      <div
        aria-hidden="true"
        className="absolute h-[420px] w-[420px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(245,220,229,0.4) 0%, rgba(206,217,183,0.18) 50%, transparent 74%)",
        }}
      />

      {/* Wrapping paper backdrop shapes emerging at Scene C */}
      <div
        aria-hidden="true"
        className="absolute h-[360px] w-[260px] rounded-t-[130px] rounded-b-[40px] bg-[#F8F1E5] border border-[#40343F]/8 shadow-lg transition-all duration-500"
        style={{
          opacity: wrap * (1 - finish * 0.85),
          transform: `translateY(${(1 - wrap) * 48}px) scale(${0.86 + wrap * 0.14}) rotate(-5deg)`,
        }}
      />
      <div
        aria-hidden="true"
        className="absolute h-[340px] w-[250px] rounded-t-[120px] rounded-b-[40px] bg-[#F5DCE5]/90 border border-[#BD8499]/20 shadow-md transition-all duration-500"
        style={{
          opacity: Math.max(0, (wrap - 0.25) * 1.33) * (1 - finish * 0.85),
          transform: `translateY(${(1 - wrap) * 56}px) scale(${0.84 + wrap * 0.16}) rotate(6deg)`,
        }}
      />

      {/* Individual botanical stems converging from Scene A -> Scene B */}
      <div
        className="relative h-[420px] w-[340px] sm:h-[480px] sm:w-[400px]"
        style={{ opacity: 1 - finish * 0.92 }}
      >
        <img
          src={BOTANICAL_ASSETS.eucalyptusSprig.fallbackPath}
          alt=""
          className="absolute left-1/2 top-1/2 w-[195px] sm:w-[230px] -translate-x-1/2 -translate-y-1/2 transition-transform duration-500"
          style={{
            transform: `translate(${-88 * spread - 22}px, ${-72 * spread - 35}px) rotate(${-22 - 14 * spread}deg)`,
          }}
        />
        <img
          src={BOTANICAL_ASSETS.ivoryTulip.fallbackPath}
          alt=""
          className="absolute left-1/2 top-1/2 w-[165px] sm:w-[195px] -translate-x-1/2 -translate-y-1/2 transition-transform duration-500"
          style={{
            transform: `translate(${95 * spread + 28}px, ${-68 * spread - 42}px) rotate(${18 + 15 * spread}deg)`,
          }}
        />
        <img
          src={BOTANICAL_ASSETS.blushPeony.fallbackPath}
          alt=""
          className="absolute left-1/2 top-1/2 w-[195px] sm:w-[225px] -translate-x-1/2 -translate-y-1/2 transition-transform duration-500"
          style={{
            transform: `translate(${-74 * spread - 24}px, ${64 * spread - 8}px) rotate(${-10 - 12 * spread}deg)`,
          }}
        />
        <img
          src={BOTANICAL_ASSETS.dustyRose.fallbackPath}
          alt=""
          className="absolute left-1/2 top-1/2 w-[180px] sm:w-[210px] -translate-x-1/2 -translate-y-1/2 transition-transform duration-500"
          style={{
            transform: `translate(${70 * spread + 16}px, ${56 * spread - 2}px) rotate(${8 + 14 * spread}deg)`,
          }}
        />
      </div>

      {/* Final assembled bouquet settling in Scene D/E */}
      <img
        src={BOTANICAL_ASSETS.heroBouquet.fallbackPath}
        alt={`Tahap ${activeChapter + 1}: Buket utuh Bloom Studio`}
        className="absolute max-h-[72%] w-[290px] sm:w-[370px] object-contain drop-shadow-[0_32px_42px_rgba(64,52,63,0.16)] transition-all duration-700"
        style={{
          opacity: finish,
          transform: `scale(${0.92 + finish * 0.08}) translateY(${(1 - finish) * 20}px)`,
        }}
      />
    </div>
  );
}

import { lazy, Suspense, useCallback, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { BOTANICAL_ASSETS } from '@/data/bloomData';
import {
    useInViewport,
    useViewportCapability,
} from '@/hooks/useViewportCapability';

const HeroSceneV2 = lazy(() =>
    import('@/components/v2/HeroSceneV2').then((m) => ({
        default: m.HeroSceneV2,
    })),
);

interface HeroSectionV2Props {
  onOpenStudio: (context?: { source?: string; preset?: string }) => void;
  onOpenGuide: () => void;
}

/**
 * Progressive 2.5D Exploded Bouquet LCP Fallback (loads immediately on frame 1
 * and serves reduced-motion / no-WebGL devices with authentic exploded depth).
 */
function HeroFallbackV2({
  hidden,
  isProgressivePlaceholder,
}: {
  hidden: boolean;
  isProgressivePlaceholder: boolean;
}) {
  return (
    <div
      aria-hidden={isProgressivePlaceholder ? true : undefined}
      className={`pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-700 ${
        hidden ? "opacity-0" : "opacity-100"
      }`}
    >
      {/* Right-anchored exploded floral composition */}
      <div className="relative mx-auto h-full max-w-[1440px]">
        <img
          src="/assets/cutouts/paper-sheet-ivory.png"
          alt=""
          width={720}
          height={960}
          className="absolute right-[16%] md:right-[22%] top-[14%] w-[260px] md:w-[390px] -rotate-12 opacity-85"
        />
        <img
          src="/assets/cutouts/paper-sheet-pink.png"
          alt=""
          width={720}
          height={960}
          className="absolute right-[2%] md:right-[5%] top-[16%] w-[270px] md:w-[400px] rotate-12 opacity-85"
        />
        <img
          src={BOTANICAL_ASSETS.eucalyptusSprig.fallbackPath}
          alt=""
          width={420}
          height={560}
          className="float-ambient-delayed absolute right-[24%] top-[8%] w-[220px] md:w-[320px] -rotate-[24deg]"
        />
        <img
          src={BOTANICAL_ASSETS.ivoryTulip.fallbackPath}
          alt=""
          width={380}
          height={507}
          className="float-ambient absolute right-[10%] top-[6%] w-[165px] md:w-[240px] rotate-[16deg]"
        />
        <img
          src={BOTANICAL_ASSETS.blushPeony.fallbackPath}
          alt=""
          width={380}
          height={507}
          className="float-ambient absolute right-[20%] top-[24%] w-[220px] md:w-[320px] -rotate-[14deg]"
        />
        <img
          src={BOTANICAL_ASSETS.dustyRose.fallbackPath}
          alt="Instalasi buket mekar Bloom Studio dengan mawar dusty pink, peony blush, tulip gading, kertas matte, dan pita satin biru"
          fetchPriority="high"
          width={380}
          height={507}
          className="float-ambient-delayed absolute right-[10%] top-[22%] w-[225px] md:w-[330px] rotate-[4deg] drop-shadow-[0_32px_40px_rgba(64,52,63,0.14)]"
        />
        <img
          src="/assets/cutouts/satin-bow-blue.png"
          alt=""
          width={361}
          height={358}
          className="float-ambient absolute right-[14%] bottom-[10%] w-[200px] md:w-[290px] drop-shadow-[0_24px_30px_rgba(64,52,63,0.14)]"
        />
      </div>
    </div>
  );
}

/**
 * V2 Priority 1 — Full-Bleed Exploded Bouquet Art Installation Hero.
 * Zero enclosing border boxes; dramatic scale; unified typography + CTA cluster.
 */
export function HeroSectionV2({
  onOpenStudio,
  onOpenGuide,
}: HeroSectionV2Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const inViewport = useInViewport(sectionRef, "120px 0px");
  const { isMobile, prefersReducedMotion, webglSupported, mounted } =
    useViewportCapability();
  const [sceneReady, setSceneReady] = useState(false);

  const handleReady = useCallback(() => setSceneReady(true), []);
  const enable3D = mounted && webglSupported && !prefersReducedMotion;

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#FFFCF6] flex flex-col justify-between"
    >
      {/* Soft warm directional sunlit studio backdrop (no harsh box borders) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 64% at 68% 46%, rgba(245,220,229,0.38) 0%, rgba(247,230,169,0.16) 44%, rgba(255,252,246,0) 76%), radial-gradient(circle at 14% 78%, rgba(206,217,183,0.18) 0%, transparent 48%)",
        }}
      />

      {/* Full-bleed 3D Exploded Bouquet Installation */}
      <div className="pointer-events-none absolute inset-0 z-10">
        <HeroFallbackV2
          isProgressivePlaceholder={enable3D}
          hidden={enable3D && sceneReady}
        />
        {enable3D && (
          <Suspense fallback={null}>
            <HeroSceneV2
              isMobile={isMobile}
              inViewport={inViewport}
              onReady={handleReady}
            />
          </Suspense>
        )}
      </div>

      {/* Soft left editorial scrim on mobile/tablet so headline & CTA stay razor-sharp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-15 md:bg-gradient-to-r md:from-[#FFFCF6]/82 md:via-[#FFFCF6]/28 md:to-transparent"
      />

      {/* Unified Editorial Headline & Primary CTA Integrated Directly Into Scene */}
      <div className="relative z-20 mx-auto flex min-h-[100svh] w-full max-w-[1440px] flex-col justify-between px-6 sm:px-10 lg:px-16 pt-28 pb-16 md:pt-36 md:pb-12">
        {/* Main Hero Typography + Immediate Action Cluster (vertically poised on desktop, bottom-anchored on mobile portrait) */}
        <div className="mt-auto md:my-auto max-w-[580px] rounded-[28px] bg-[#FFFCF6]/84 backdrop-blur-[8px] md:bg-transparent md:backdrop-blur-none p-5 sm:p-6 md:p-0 border border-[#40343F]/8 md:border-none">
          <p className="text-[0.72rem] sm:text-[0.76rem] font-medium uppercase tracking-[0.26em] text-[#9C657A]">
            Bloom Studio — Atelier Florist Interaktif
          </p>

          <h1
            id="main-content"
            tabIndex={-1}
            lang="en"
            className="mt-4 font-editorial text-[3.4rem] sm:text-[4.8rem] lg:text-[6.2rem] xl:text-[6.8rem] font-normal leading-[0.9] tracking-[-0.03em] text-[#40343F] focus:outline-none"
          >
            Let your
            <span className="block italic text-[#9C657A] pl-6 sm:pl-12">
              story bloom.
            </span>
          </h1>

          <p className="mt-5 sm:mt-6 max-w-[430px] text-[1.04rem] sm:text-[1.16rem] leading-relaxed text-[#40343F]/88">
            Rangkai buket yang hanya bisa kamu ciptakan — dari setiap kelopak,
            lipatan kertas matte, hingga simpul pita satin.
          </p>

          {/* Primary CTA kept immediately beside the headline */}
          <div className="mt-7 sm:mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() =>
                onOpenStudio({ source: "V2 Hero — Mulai Merangkai" })
              }
              className="bloom-cta-primary cursor-pointer"
            >
              <span>Mulai Merangkai</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href="#bloom-in-motion"
              className="bloom-cta-secondary"
            >
              <span>Saksikan Prosesnya</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* Quiet secondary atelier links */}
          <div className="mt-6 flex items-center gap-4 text-[0.82rem] text-[#6B5B69]">
            <a
              href="#inspirasi"
              className="border-b border-[#40343F]/25 pb-0.5 transition-colors hover:border-[#9C657A] hover:text-[#9C657A]"
            >
              Jelajahi Inspirasi
            </a>
            <span aria-hidden="true" className="text-[#BD8499]">
              /
            </span>
            <button
              type="button"
              onClick={onOpenGuide}
              className="border-b border-[#40343F]/25 pb-0.5 transition-colors hover:border-[#9C657A] hover:text-[#9C657A] cursor-pointer"
            >
              Panduan Bunga
            </button>
          </div>
        </div>

        {/* Minimal editorial bottom scroll whisper (clear of floating version switcher) */}
        <div className="hidden md:flex items-center justify-between pt-6 pr-52 text-[0.76rem] uppercase tracking-[0.2em] text-[#6B5B69]">
          <span>Instalasi 01 — Exploded Botanical Assembly</span>
          <a
            href="#bloom-in-motion"
            className="inline-flex items-center gap-2 text-[#40343F]/80 transition-colors hover:text-[#9C657A]"
          >
            <span>Gulir untuk menyatukan kelopak</span>
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

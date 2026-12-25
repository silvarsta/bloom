import { lazy, Suspense, useCallback, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react';
import { HeroSceneFallback } from '@/components/SceneFallback';
import {
    useInViewport,
    useViewportCapability,
} from '@/hooks/useViewportCapability';

const HeroScene = lazy(() =>
    import('@/components/HeroScene').then((m) => ({ default: m.HeroScene })),
);

interface HeroSectionProps {
  onOpenStudio: (context?: { source?: string; preset?: string }) => void;
  onOpenGuide: () => void;
}

export function HeroSection({ onOpenStudio, onOpenGuide }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const inViewport = useInViewport(sectionRef, "120px 0px");
  const { isMobile, prefersReducedMotion, webglSupported, mounted } =
    useViewportCapability();
  const [sceneReady, setSceneReady] = useState(false);

  const handleReady = useCallback(() => {
    setSceneReady(true);
  }, []);

  const enable3D = mounted && webglSupported && !prefersReducedMotion;

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#FFFCF6] atelier-paper-texture pt-20 md:pt-0 flex flex-col justify-between"
    >
      {/* Subtle editorial studio vignette & archival framing lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-24 bottom-8 hidden lg:block border border-[#40343F]/[0.06] rounded-[36px]"
      />

      {/* Full-bleed suspended bouquet stage (progressive LCP fallback + 3D WebGL scene) */}
      <div className="pointer-events-none absolute inset-0 z-10">
        <HeroSceneFallback
          isProgressivePlaceholder={enable3D}
          hidden={enable3D && sceneReady}
        />
        {enable3D && (
          <Suspense fallback={null}>
            <HeroScene
              isMobile={isMobile}
              inViewport={inViewport}
              onReady={handleReady}
            />
          </Suspense>
        )}
      </div>

      {/* Integrated editorial typography & actions composed AROUND the suspended bouquet */}
      <div className="relative z-20 mx-auto flex min-h-[calc(100svh-5rem)] md:min-h-[100svh] w-full max-w-[1380px] flex-col justify-between px-5 sm:px-8 lg:px-14 pt-6 md:pt-28 pb-8 md:pb-12">
        {/* Top editorial band: headline integrated asymmetrically across the installation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-4">
          <div className="lg:col-span-5">
            <p className="inline-flex items-center gap-2 text-[0.72rem] sm:text-[0.76rem] uppercase tracking-[0.22em] text-[#9C657A]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Atelier Florist Interaktif — Jakarta</span>
            </p>
            <h1
              id="main-content"
              tabIndex={-1}
              lang="en"
              className="mt-3 font-editorial text-[3.1rem] sm:text-[4.3rem] lg:text-[5.25rem] xl:text-[5.8rem] font-normal leading-[0.94] tracking-[-0.025em] text-[#40343F] focus:outline-none"
            >
              Let your
              <span className="block italic text-[#9C657A] pl-4 sm:pl-8">
                story bloom.
              </span>
            </h1>
          </div>

          {/* Right upper editorial counter-weight (desktop) */}
          <div className="hidden lg:flex lg:col-span-4 lg:col-start-9 flex-col items-end text-right pt-6">
            <p className="max-w-[270px] text-[0.92rem] leading-relaxed text-[#40343F]/82">
              Bukan sekadar memilih buket jadi. Rasakan pengalaman merangkai setiap kelopak, kertas matte, dan simpul pita bersama atelier kami.
            </p>
            <div className="mt-4 flex items-center gap-4 text-[0.8rem] text-[#6B5B69]">
              <a
                href="#inspirasi"
                className="border-b border-[#40343F]/25 pb-0.5 transition-colors hover:border-[#9C657A] hover:text-[#9C657A]"
              >
                Inspirasi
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
        </div>

        {/* Bottom editorial band: Indonesian subtitle + primary CTA + scroll cue */}
        <div className="mt-auto grid grid-cols-1 lg:grid-cols-12 items-end gap-6 pt-[42vh] sm:pt-[46vh] md:pt-0">
          {/* Bottom-left primary action block with soft ivory readability halo on small screens */}
          <div className="lg:col-span-5 rounded-[26px] bg-[#FFFCF6]/82 backdrop-blur-[6px] lg:bg-transparent lg:backdrop-blur-none p-5 sm:p-6 lg:p-0 border border-[#40343F]/8 lg:border-none">
            <p className="text-[1.02rem] sm:text-[1.12rem] leading-snug text-[#40343F]">
              Rangkai buket yang hanya bisa kamu ciptakan.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenStudio({ source: "Hero — Mulai Merangkai" })}
                className="bloom-cta-primary cursor-pointer"
              >
                <span>Mulai Merangkai</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#bloom-in-motion"
                className="bloom-cta-secondary"
              >
                <span>Lihat Prosesnya</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Bottom-right botanical specimen caption */}
          <div className="hidden lg:flex lg:col-span-4 lg:col-start-9 flex-col items-end text-right">
            <p className="font-editorial italic text-[1.15rem] text-[#9C657A]">
              No. 01 — The Suspended Bouquet
            </p>
            <p className="mt-1 text-[0.78rem] tracking-[0.06em] uppercase text-[#6B5B69]">
              Peony Blush • Mawar Dusty • Tulip Gading • Pita Satin
            </p>
            <a
              href="#bloom-in-motion"
              className="mt-4 inline-flex items-center gap-2 text-[0.8rem] text-[#40343F]/75 transition-colors hover:text-[#9C657A]"
            >
              <span>Gulir untuk melihat buket dirangkai</span>
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

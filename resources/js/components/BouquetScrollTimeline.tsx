import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, FastForward } from 'lucide-react';
import { ASSEMBLY_CHAPTERS } from '@/data/bloomData';
import { AssemblySceneFallback } from '@/components/SceneFallback';
import {
    useInViewport,
    useViewportCapability,
} from '@/hooks/useViewportCapability';

const BouquetAssemblyScene = lazy(() =>
    import('@/components/BouquetAssemblyScene').then((m) => ({
        default: m.BouquetAssemblyScene,
    })),
);

interface BouquetScrollTimelineProps {
  onOpenStudio: (context?: { source?: string; preset?: string }) => void;
}

export function BouquetScrollTimeline({
  onOpenStudio,
}: BouquetScrollTimelineProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<number>(0);
  const inViewport = useInViewport(trackRef, "240px 0px");
  const { isMobile, prefersReducedMotion, webglSupported, mounted } =
    useViewportCapability();

  const [activeChapter, setActiveChapter] = useState(0);
  const [fallbackProgress, setFallbackProgress] = useState(0);

  const enable3D = mounted && webglSupported && !prefersReducedMotion;

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    if (prefersReducedMotion) {
      // Reduced motion: let users step deterministically via chapter tabs
      const target = ASSEMBLY_CHAPTERS[activeChapter]?.range[1] ?? 0.2;
      progressRef.current = target;
      setFallbackProgress(target);
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const st = ScrollTrigger.create({
      trigger: track,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.4,
      onUpdate: (self) => {
        const p = self.progress;
        progressRef.current = p;

        if (!enable3D) {
          setFallbackProgress(p);
        }

        // Determine active chapter without triggering excess React updates
        let nextIdx = 0;
        for (let i = 0; i < ASSEMBLY_CHAPTERS.length; i++) {
          const [min, max] = ASSEMBLY_CHAPTERS[i].range;
          if (p >= min && p <= max + 0.001) {
            nextIdx = i;
            break;
          }
        }
        setActiveChapter((prev) => (prev === nextIdx ? prev : nextIdx));
      },
    });

    return () => {
      st.kill();
    };
  }, [enable3D, prefersReducedMotion]);

  const jumpToChapter = (idx: number) => {
    const chapter = ASSEMBLY_CHAPTERS[idx];
    if (!chapter) return;

    if (prefersReducedMotion || !trackRef.current) {
      const mid =
        idx === ASSEMBLY_CHAPTERS.length - 1
          ? 0.98
          : (chapter.range[0] + chapter.range[1]) * 0.52;
      setActiveChapter(idx);
      progressRef.current = mid;
      setFallbackProgress(mid);
      return;
    }

    const rect = trackRef.current.getBoundingClientRect();
    const trackTop = window.scrollY + rect.top;
    const scrollable = Math.max(1, trackRef.current.offsetHeight - window.innerHeight);
    const targetProgress =
      idx === ASSEMBLY_CHAPTERS.length - 1
        ? 0.96
        : chapter.range[0] + (chapter.range[1] - chapter.range[0]) * 0.55;

    window.scrollTo({
      top: trackTop + scrollable * targetProgress,
      behavior: "smooth",
    });
  };

  const current = ASSEMBLY_CHAPTERS[activeChapter] ?? ASSEMBLY_CHAPTERS[0];
  const isFinale = current.id === "made";

  return (
    <section
      id="bloom-in-motion"
      aria-labelledby="bloom-in-motion-heading"
      className="relative w-full bg-[#F7F1E7]"
    >
      {/* Organic paper-fold transition top edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-8 h-12 bg-[#F7F1E7] paper-edge-top"
      />

      {/* Scroll-driven sticky stage container */}
      <div
        ref={trackRef}
        className={
          prefersReducedMotion
            ? "relative min-h-[88vh] py-12"
            : "relative h-[340vh] md:h-[430vh]"
        }
      >
        <div className="sticky top-0 flex h-[100svh] w-full flex-col overflow-hidden">
          {/* Ambient tonal shift across assembly chapters */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-700"
            style={{
              background:
                activeChapter <= 1
                  ? "radial-gradient(circle at 64% 48%, rgba(255,252,246,0.92) 0%, rgba(247,241,231,0.7) 58%, rgba(239,230,216,0.5) 100%)"
                  : activeChapter === 2
                    ? "radial-gradient(circle at 64% 48%, rgba(245,220,229,0.42) 0%, rgba(247,241,231,0.88) 58%, rgba(239,230,216,0.6) 100%)"
                    : activeChapter === 3
                      ? "radial-gradient(circle at 64% 48%, rgba(197,214,228,0.34) 0%, rgba(247,241,231,0.88) 56%, rgba(245,220,229,0.3) 100%)"
                      : "radial-gradient(circle at 62% 48%, rgba(255,252,246,0.96) 0%, rgba(247,230,169,0.22) 48%, rgba(245,220,229,0.32) 100%)",
            }}
          />

          {/* Continuous 3D or 2.5D Bouquet Stage */}
          <div className="pointer-events-none absolute inset-0 z-10">
            {enable3D ? (
              <Suspense fallback={null}>
                <BouquetAssemblyScene
                  progressRef={progressRef}
                  isMobile={isMobile}
                  inViewport={inViewport}
                />
              </Suspense>
            ) : (
              <AssemblySceneFallback
                activeChapter={activeChapter}
                progress={fallbackProgress}
              />
            )}
          </div>

          {/* Editorial overlay chrome */}
          <div className="relative z-20 mx-auto flex h-full w-full max-w-[1380px] flex-col justify-between px-5 sm:px-8 lg:px-14 pt-22 pb-6 md:pt-28 md:pb-12">
            {/* Top row: Section header + Skip directly to studio */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[0.72rem] uppercase tracking-[0.22em] text-[#9C657A]">
                  02 — <span lang="en">Bloom in Motion</span>
                </p>
                <h2
                  id="bloom-in-motion-heading"
                  className="sr-only"
                >
                  Bloom in Motion — Proses Merangkai Buket
                </h2>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href="#gaya-buket"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#40343F]/16 bg-[#FFFCF6]/80 px-3.5 py-2 text-[0.78rem] font-medium text-[#40343F] transition-colors hover:bg-[#F5DCE5]/70"
                >
                  <FastForward className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Lewati Animasi</span>
                </a>
                <button
                  type="button"
                  onClick={() =>
                    onOpenStudio({ source: "Bloom in Motion — Langsung ke Studio" })
                  }
                  className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#40343F]/90 px-4 py-2 text-[0.78rem] font-medium text-[#FFFCF6] transition-colors hover:bg-[#9C657A] cursor-pointer"
                >
                  <span>Langsung ke Studio</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Middle-left editorial storytelling copy (repositioned cleanly at bottom on mobile) */}
            <div className="mt-auto md:my-auto max-w-[440px] lg:max-w-[470px]">
              <div className="rounded-[26px] bg-[#FFFCF6]/86 backdrop-blur-[8px] md:bg-[#FFFCF6]/68 md:backdrop-blur-[5px] border border-[#40343F]/10 p-5 sm:p-7 shadow-[0_24px_50px_-28px_rgba(64,52,63,0.18)] transition-all duration-500">
                <div className="flex items-center justify-between gap-3">
                  <span
                    lang="en"
                    className="text-[0.72rem] font-medium uppercase tracking-[0.16em] text-[#9C657A]"
                  >
                    {current.eyebrow}
                  </span>
                  <span className="font-editorial italic text-lg text-[#9C657A] whitespace-nowrap shrink-0">
                    {current.index} / 05
                  </span>
                </div>

                <h3
                  lang={isFinale ? "en" : "id"}
                  className="mt-2.5 font-editorial text-[2rem] sm:text-[2.55rem] lg:text-[2.95rem] font-normal leading-[1.03] tracking-[-0.015em] text-[#40343F]"
                >
                  {current.headline}
                </h3>

                <p className="mt-2 font-editorial italic text-[1.08rem] sm:text-[1.18rem] text-[#9C657A]">
                  {current.indonesianSub}
                </p>

                <p className="mt-3 text-[0.88rem] sm:text-[0.94rem] leading-relaxed text-[#40343F]/82">
                  {current.description}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#40343F]/10 pt-4">
                  <span className="text-[0.75rem] tracking-[0.04em] text-[#6B5B69]">
                    {current.detailNote}
                  </span>

                  {isFinale && (
                    <button
                      type="button"
                      onClick={() =>
                        onOpenStudio({
                          source: "Scene E — Made By You",
                          preset: "Korean Classic Signature",
                        })
                      }
                      className="bloom-cta-primary cursor-pointer"
                    >
                      <span>Kreasikan Buketmu</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Bottom deterministic step controls (accessible & tap-friendly on mobile!) */}
            <div className="mt-4 md:mt-0 flex flex-wrap items-center justify-between gap-4">
              <div
                role="tablist"
                aria-label="Tahapan merangkai buket"
                className="flex flex-wrap items-center gap-1.5 sm:gap-2"
              >
                {ASSEMBLY_CHAPTERS.map((chap, idx) => {
                  const isActive = idx === activeChapter;
                  const isCompleted = idx < activeChapter;
                  return (
                    <button
                      key={chap.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => jumpToChapter(idx)}
                      className={`inline-flex min-h-[38px] items-center gap-2 rounded-full px-3.5 py-1.5 text-[0.78rem] transition-all cursor-pointer ${
                        isActive
                          ? "bg-[#40343F] text-[#FFFCF6] shadow-sm"
                          : isCompleted
                            ? "bg-[#F5DCE5]/85 text-[#40343F] hover:bg-[#F5DCE5]"
                            : "bg-[#FFFCF6]/75 text-[#6B5B69] border border-[#40343F]/12 hover:bg-[#FFFCF6]"
                      }`}
                    >
                      <span className="font-editorial italic text-sm">
                        {chap.index}
                      </span>
                      <span className="hidden sm:inline">
                        {chap.id === "choose"
                          ? "Pilih Bunga"
                          : chap.id === "dance"
                            ? "Rangkai"
                            : chap.id === "wrap"
                              ? "Balut Kertas"
                              : chap.id === "tie"
                                ? "Ikat Pita"
                                : "Siap Milikmu"}
                      </span>
                    </button>
                  );
                })}
              </div>

              <p className="hidden lg:block text-[0.76rem] text-[#6B5B69]">
                Gulir naik atau turun untuk memutar balik rangkaian secara alami
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

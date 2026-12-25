import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, FastForward, Film } from 'lucide-react';
import { BOTANICAL_ASSETS } from '@/data/bloomData';
import { AssemblySceneFallback } from '@/components/SceneFallback';
import {
    useInViewport,
    useViewportCapability,
} from '@/hooks/useViewportCapability';

const BouquetAssemblySceneV2 = lazy(() =>
    import('@/components/v2/BouquetAssemblySceneV2').then((m) => ({
        default: m.BouquetAssemblySceneV2,
    })),
);

interface V2AssemblyStage {
  id: string;
  index: string;
  range: [number, number];
  scrollLabel: string;
  eyebrow: string;
  headline: string;
  indonesianSub: string;
  description: string;
  cameraNote: string;
  motionSpec: string;
}

const V2_STAGES: V2AssemblyStage[] = [
  {
    id: "suspended",
    index: "01",
    range: [0.0, 0.2],
    scrollLabel: "0% – 20%",
    eyebrow: "Frame 01 — Individual Blooms Suspended",
    headline: "Setiap tangkai berdiri dalam keindahannya.",
    indonesianSub: "Mawar dusty, peony blush, tulip gading & eucalyptus.",
    description:
      "Sembilan tangkai botani pilihan melayang terpisah di kedalaman ruang atelier, memperlihatkan tekstur kelopak alami sebelum dirangkai.",
    cameraNote: "Camera Z: 6.95 → 6.27 (macro push-in)",
    motionSpec: "9 curved photo planes • ambient sine drift per depth layer",
  },
  {
    id: "converging",
    index: "02",
    range: [0.2, 0.4],
    scrollLabel: "20% – 40%",
    eyebrow: "Frame 02 — Moving Toward the Binding Waist",
    headline: "Menari perlahan menuju satu titik ikat.",
    indonesianSub: "Lintasan lengkung spiral khas florist Korea.",
    description:
      "Tiap batang bergerak berurutan sepanjang lintasan parabola lembut menuju titik ikat bersama, menyelaraskan sudut dan lapisan kedalaman.",
    cameraNote: "Camera Y: +0.10 gentle arc • subtle yaw",
    motionSpec: "GSAP ScrollTrigger scrub 0.4 • staggered easeOutCubic arcs",
  },
  {
    id: "unwrapped",
    index: "03",
    range: [0.4, 0.6],
    scrollLabel: "40% – 60%",
    eyebrow: "Frame 03 — Naturally Arranged Unwrapped Bouquet",
    headline: "Rangkaian spiral utuh, sebelum kertas menyentuh.",
    indonesianSub: "Siluet hand-tied yang lapang dan bernapas.",
    description:
      "Seluruh sembilan tangkai kini membentuk buket hand-tied alami tanpa balutan kertas — memperlihatkan keseimbangan ruang antar kelopak.",
    cameraNote: "Camera poise ±3.5° • focus on stem silhouette",
    motionSpec: "Coherent depth layering • foliage back, tulips high, roses heart",
  },
  {
    id: "wrapping",
    index: "04",
    range: [0.6, 0.8],
    scrollLabel: "60% – 80%",
    eyebrow: "Frame 04 — Ivory & Dusty Pink Wrapping Forming",
    headline: "Dua lapisan kertas matte memeluk tangkai.",
    indonesianSub: "Porcelain Ivory di dalam, Dusty Pink di luar.",
    description:
      "Lembaran kertas Porcelain Ivory hadir pertama membungkus batang, diikuti lipatan couture Dusty Pink di luar yang membingkai bunga dengan kontras hangat.",
    cameraNote: "Camera Z steady • soft blush lighting bloom",
    motionSpec: "6 curved 3D textured paper meshes • sequential inner→outer fold",
  },
  {
    id: "ribbon-finale",
    index: "05",
    range: [0.8, 1.0],
    scrollLabel: "80% – 100%",
    eyebrow: "Frame 05 — Satin Ribbon Tied · Made By You",
    headline: "Now, make one of your own.",
    indonesianSub: "Pita satin biru pucat & sepucuk kartu ucapan.",
    description:
      "Pita satin Ribbon Blue melingkari titik ikat bersama kartu pesan personal — menyempurnakan satu buket utuh yang siap kamu kustomisasi.",
    cameraNote: "Camera Z: 6.27 → 6.69 (heroic atelier pull-back)",
    motionSpec: "3D silk ribbon collar + photorealistic bow + drifting 3D petals",
  },
];

interface BouquetScrollTimelineV2Props {
  onOpenStudio: (context?: { source?: string; preset?: string }) => void;
}

/**
 * V2 Priority 2 — Unboxed Cinematic Continuous 5-Stage Scroll Experience
 * + Interactive 5-Frame Storyboard & Three.js/GSAP Technical Motion Strip.
 */
export function BouquetScrollTimelineV2({
  onOpenStudio,
}: BouquetScrollTimelineV2Props) {
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<number>(0);
  const inViewport = useInViewport(trackRef, "240px 0px");
  const { isMobile, prefersReducedMotion, webglSupported, mounted } =
    useViewportCapability();

  const [activeStage, setActiveStage] = useState(0);
  const [fallbackProgress, setFallbackProgress] = useState(0);

  const enable3D = mounted && webglSupported && !prefersReducedMotion;

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    if (prefersReducedMotion) {
      const target = V2_STAGES[activeStage]?.range[1] ?? 0.2;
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

        let nextIdx = 0;
        for (let i = 0; i < V2_STAGES.length; i++) {
          const [min, max] = V2_STAGES[i].range;
          if (p >= min && p <= max + 0.001) {
            nextIdx = i;
            break;
          }
        }
        setActiveStage((prev) => (prev === nextIdx ? prev : nextIdx));
      },
    });

    return () => st.kill();
  }, [enable3D, prefersReducedMotion]);

  const jumpToStage = (idx: number) => {
    const st = V2_STAGES[idx];
    if (!st) return;

    if (prefersReducedMotion || !trackRef.current) {
      const mid =
        idx === V2_STAGES.length - 1
          ? 0.98
          : (st.range[0] + st.range[1]) * 0.54;
      setActiveStage(idx);
      progressRef.current = mid;
      setFallbackProgress(mid);
      return;
    }

    const rect = trackRef.current.getBoundingClientRect();
    const trackTop = window.scrollY + rect.top;
    const scrollable = Math.max(
      1,
      trackRef.current.offsetHeight - window.innerHeight
    );
    const targetProgress =
      idx === V2_STAGES.length - 1
        ? 0.97
        : st.range[0] + (st.range[1] - st.range[0]) * 0.58;

    window.scrollTo({
      top: trackTop + scrollable * targetProgress,
      behavior: "smooth",
    });
  };

  const current = V2_STAGES[activeStage] ?? V2_STAGES[0];
  const isFinale = activeStage === V2_STAGES.length - 1;

  return (
    <section
      id="bloom-in-motion"
      aria-labelledby="bloom-in-motion-v2-heading"
      className="relative w-full bg-[#F7F1E7]"
    >
      {/* Continuous Sticky Scroll Stage */}
      <div
        ref={trackRef}
        className={
          prefersReducedMotion
            ? "relative min-h-[90vh] py-12"
            : "relative h-[380vh] md:h-[460vh]"
        }
      >
        <div className="sticky top-0 flex h-[100svh] w-full flex-col overflow-hidden">
          {/* Atmospheric tonal lighting shifting organically with each stage */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-700"
            style={{
              background:
                activeStage === 0
                  ? "radial-gradient(circle at 66% 48%, rgba(255,252,246,0.92) 0%, rgba(247,241,231,0.75) 58%, rgba(239,230,216,0.5) 100%)"
                  : activeStage <= 2
                    ? "radial-gradient(circle at 66% 48%, rgba(255,252,246,0.95) 0%, rgba(206,217,183,0.18) 52%, rgba(247,241,231,0.85) 100%)"
                    : activeStage === 3
                      ? "radial-gradient(circle at 66% 48%, rgba(245,220,229,0.44) 0%, rgba(247,241,231,0.88) 58%, rgba(239,230,216,0.55) 100%)"
                      : "radial-gradient(circle at 66% 48%, rgba(255,252,246,0.96) 0%, rgba(197,214,228,0.28) 46%, rgba(245,220,229,0.26) 100%)",
            }}
          />

          {/* Continuous 3D or 2.5D Bouquet Stage */}
          <div className="pointer-events-none absolute inset-0 z-10">
            {enable3D ? (
              <Suspense fallback={null}>
                <BouquetAssemblySceneV2
                  progressRef={progressRef}
                  isMobile={isMobile}
                  inViewport={inViewport}
                />
              </Suspense>
            ) : (
              <AssemblySceneFallback
                activeChapter={activeStage}
                progress={fallbackProgress}
              />
            )}
          </div>

          {/* Unboxed Editorial Typography Integrated Directly Into Open Atelier Canvas */}
          <div className="relative z-20 mx-auto flex h-full w-full max-w-[1440px] flex-col justify-between px-6 sm:px-10 lg:px-16 pt-22 pb-16 md:pt-28 md:pb-12">
            {/* Top minimal chrome row */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <p className="text-[0.72rem] font-medium uppercase tracking-[0.24em] text-[#9C657A]">
                  02 — <span lang="en">Bloom in Motion</span>
                </p>
                <span
                  aria-hidden="true"
                  className="hidden sm:inline-block h-px w-10 bg-[#40343F]/20"
                />
                <span className="hidden sm:inline text-[0.74rem] text-[#6B5B69]">
                  Scroll {current.scrollLabel}
                </span>
                <h2 id="bloom-in-motion-v2-heading" className="sr-only">
                  Bloom in Motion — 5 Tahap Merangkai Buket
                </h2>
              </div>

              <div className="flex items-center gap-2.5">
                <a
                  href="#storyboard-v2"
                  className="hidden lg:inline-flex items-center gap-1.5 rounded-full border border-[#40343F]/16 bg-[#FFFCF6]/75 px-3.5 py-2 text-[0.76rem] font-medium text-[#40343F] transition-colors hover:bg-[#F5DCE5]/70"
                >
                  <Film className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>5-Frame Storyboard</span>
                </a>
                <a
                  href="#gaya-buket"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#40343F]/16 bg-[#FFFCF6]/75 px-3.5 py-2 text-[0.76rem] font-medium text-[#40343F] transition-colors hover:bg-[#F5DCE5]/70"
                >
                  <FastForward className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Lewati</span>
                </a>
              </div>
            </div>

            {/* UNBOXED Editorial Narrative Directly on Canvas (light protective veil only on narrow mobile portrait) */}
            <div className="mt-auto md:my-auto max-w-[460px] lg:max-w-[500px] rounded-[24px] bg-[#F7F1E7]/88 backdrop-blur-[6px] md:bg-transparent md:backdrop-blur-none p-5 md:p-0">
              {/* Oversized delicate watermark numeral */}
              <div className="flex items-baseline gap-4">
                <span
                  aria-hidden="true"
                  className="font-editorial italic text-[3.2rem] sm:text-[4.6rem] lg:text-[5.5rem] leading-none text-[#BD8499]/50 select-none"
                >
                  {current.index}
                </span>
                <span
                  lang="en"
                  className="text-[0.72rem] font-medium uppercase tracking-[0.2em] text-[#9C657A]"
                >
                  {current.eyebrow}
                </span>
              </div>

              <h3
                lang={isFinale ? "en" : "id"}
                className="mt-2 font-editorial text-[2.25rem] sm:text-[3.1rem] lg:text-[3.75rem] font-normal leading-[0.98] tracking-[-0.02em] text-[#40343F]"
              >
                {current.headline}
              </h3>

              {/* Hairline atelier progress rule */}
              <div
                aria-hidden="true"
                className="mt-4 h-[2px] w-full max-w-[320px] overflow-hidden rounded-full bg-[#40343F]/12"
              >
                <div
                  className="h-full bg-[#9C657A] transition-all duration-500"
                  style={{ width: `${((activeStage + 1) / V2_STAGES.length) * 100}%` }}
                />
              </div>

              <p className="mt-3.5 font-editorial italic text-[1.15rem] sm:text-[1.28rem] text-[#9C657A]">
                {current.indonesianSub}
              </p>

              <p className="mt-2.5 text-[0.9rem] sm:text-[0.98rem] leading-relaxed text-[#40343F]/85">
                {current.description}
              </p>

              {isFinale && (
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenStudio({
                        source: "V2 Bloom in Motion — Made By You",
                        preset: "Signature Korean Bouquet",
                      })
                    }
                    className="bloom-cta-primary cursor-pointer"
                  >
                    <span>Kreasikan Buketmu</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>

            {/* Bottom minimal chapter selector (deterministic & tap-friendly) */}
            <div className="mt-3 md:mt-0 flex flex-wrap items-center justify-between gap-4">
              <div
                role="tablist"
                aria-label="5 tahap perakitan buket"
                className="flex flex-wrap items-center gap-1.5 sm:gap-2"
              >
                {V2_STAGES.map((st, idx) => {
                  const active = idx === activeStage;
                  const done = idx < activeStage;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => jumpToStage(idx)}
                      className={`inline-flex min-h-[38px] items-center gap-2 rounded-full px-3.5 py-1.5 text-[0.76rem] transition-all cursor-pointer ${
                        active
                          ? "bg-[#40343F] text-[#FFFCF6]"
                          : done
                            ? "bg-[#F5DCE5]/90 text-[#40343F] hover:bg-[#F5DCE5]"
                            : "bg-[#FFFCF6]/80 text-[#6B5B69] border border-[#40343F]/12 hover:bg-[#FFFCF6]"
                      }`}
                    >
                      <span className="font-editorial italic text-sm whitespace-nowrap">
                        {st.index}
                      </span>
                      <span className="hidden sm:inline whitespace-nowrap">
                        {idx === 0
                          ? "Terpisah"
                          : idx === 1
                            ? "Menyatu"
                            : idx === 2
                              ? "Buket Alami"
                              : idx === 3
                                ? "Kertas Lipat"
                                : "Pita Satin"}
                      </span>
                    </button>
                  );
                })}
              </div>

              <p className="hidden lg:block text-[0.75rem] tracking-[0.04em] text-[#6B5B69]">
                {current.cameraNote}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive 5-Frame Director's Storyboard & Three.js / GSAP Motion Annotations */}
      <div
        id="storyboard-v2"
        className="relative z-20 border-t border-[#40343F]/10 bg-[#EFE6D8]/55 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-10">
            <div>
              <p className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-[#9C657A]">
                Director&apos;s Storyboard — 5 Continuous Frames
              </p>
              <h3 className="mt-2 font-editorial text-[2rem] sm:text-[2.6rem] font-normal leading-tight text-[#40343F]">
                Koreografi Gerak &amp; Anotasi{" "}
                <span className="italic text-[#9C657A]">Three.js / GSAP</span>
              </h3>
            </div>
            <p className="max-w-[380px] text-[0.86rem] leading-relaxed text-[#6B5B69]">
              Klik salah satu frame di bawah ini untuk melompat langsung ke momen perakitan tersebut di panggung 3D.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {V2_STAGES.map((st, idx) => (
              <button
                key={st.id}
                type="button"
                onClick={() => jumpToStage(idx)}
                className="group text-left flex flex-col rounded-[22px] border border-[#40343F]/10 bg-[#FFFCF6] p-4 transition-all hover:border-[#BD8499] hover:shadow-[0_18px_36px_-22px_rgba(64,52,63,0.22)] cursor-pointer"
              >
                {/* Mini high-fidelity visual frame preview */}
                <div className="relative h-[185px] w-full overflow-hidden rounded-[14px] bg-[#F7F1E7]">
                  {idx === 0 && (
                    <>
                      <img src={BOTANICAL_ASSETS.eucalyptusSprig.fallbackPath} alt="" loading="lazy" className="absolute left-1 top-2 w-[70px] -rotate-18" />
                      <img src={BOTANICAL_ASSETS.ivoryTulip.fallbackPath} alt="" loading="lazy" className="absolute right-2 top-1 w-[60px] rotate-16" />
                      <img src={BOTANICAL_ASSETS.blushPeony.fallbackPath} alt="" loading="lazy" className="absolute left-3 bottom-1 w-[74px] -rotate-12" />
                      <img src={BOTANICAL_ASSETS.dustyRose.fallbackPath} alt="" loading="lazy" className="absolute right-3 bottom-1 w-[72px] rotate-12" />
                    </>
                  )}
                  {idx === 1 && (
                    <>
                      <img src={BOTANICAL_ASSETS.eucalyptusSprig.fallbackPath} alt="" loading="lazy" className="absolute left-[18%] top-3 w-[78px] -rotate-16" />
                      <img src={BOTANICAL_ASSETS.ivoryTulip.fallbackPath} alt="" loading="lazy" className="absolute right-[20%] top-2 w-[66px] rotate-14" />
                      <img src={BOTANICAL_ASSETS.blushPeony.fallbackPath} alt="" loading="lazy" className="absolute left-[22%] bottom-3 w-[78px] -rotate-8" />
                      <img src={BOTANICAL_ASSETS.dustyRose.fallbackPath} alt="" loading="lazy" className="absolute right-[20%] bottom-3 w-[76px] rotate-8" />
                    </>
                  )}
                  {idx === 2 && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <img src={BOTANICAL_ASSETS.eucalyptusSprig.fallbackPath} alt="" loading="lazy" className="absolute w-[104px] -translate-x-5 -translate-y-2 -rotate-18" />
                      <img src={BOTANICAL_ASSETS.ivoryTulip.fallbackPath} alt="" loading="lazy" className="absolute w-[82px] translate-x-5 -translate-y-5 rotate-15" />
                      <img src={BOTANICAL_ASSETS.blushPeony.fallbackPath} alt="" loading="lazy" className="absolute w-[92px] -translate-x-4 translate-y-1 -rotate-8" />
                      <img src={BOTANICAL_ASSETS.dustyRose.fallbackPath} alt="" loading="lazy" className="absolute w-[88px] translate-x-3 translate-y-2 rotate-6" />
                    </div>
                  )}
                  {idx === 3 && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <img src="/assets/cutouts/paper-sheet-ivory.png" alt="" loading="lazy" className="absolute w-[112px] -translate-x-2 translate-y-3 -rotate-6" />
                      <img src="/assets/cutouts/paper-sheet-pink.png" alt="" loading="lazy" className="absolute w-[112px] translate-x-2 translate-y-4 rotate-8" />
                      <img src={BOTANICAL_ASSETS.blushPeony.fallbackPath} alt="" loading="lazy" className="absolute w-[84px] -translate-x-3 -translate-y-2 -rotate-8" />
                      <img src={BOTANICAL_ASSETS.dustyRose.fallbackPath} alt="" loading="lazy" className="absolute w-[80px] translate-x-3 -translate-y-1 rotate-6" />
                    </div>
                  )}
                  {idx === 4 && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <img src={BOTANICAL_ASSETS.heroBouquet.fallbackPath} alt="" loading="lazy" className="h-[172px] w-auto object-contain" />
                    </div>
                  )}

                  <span className="absolute left-2.5 top-2.5 rounded-full bg-[#FFFCF6]/92 px-2.5 py-0.5 text-[0.68rem] font-medium text-[#9C657A]">
                    {st.index} · {st.scrollLabel}
                  </span>
                </div>

                <p className="mt-3 font-editorial text-[1.22rem] leading-snug text-[#40343F] group-hover:text-[#9C657A] transition-colors">
                  {st.eyebrow.replace(/^Frame \d+ — /, "")}
                </p>
                <p className="mt-2 text-[0.74rem] leading-relaxed text-[#6B5B69]">
                  <span className="font-medium text-[#40343F]">Camera: </span>
                  {st.cameraNote}
                </p>
                <p className="mt-1 text-[0.73rem] leading-relaxed text-[#A18A76]">
                  {st.motionSpec}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

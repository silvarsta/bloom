"use client";

import { ArrowUpRight, Compass } from "lucide-react";
import { BOTANICAL_ASSETS } from "@/data/bloomData";

interface ClosingBloomV2Props {
  onOpenStudio: (context?: { source?: string; preset?: string }) => void;
}

/**
 * V2 Priority 5 — Meaningful Photorealistic Closing Visual
 * Replaces flat pastel geometric corner decorations with an integrated
 * composition of tactile folded Korean wrapping paper, real botanical cutouts,
 * and our photorealistic Ribbon Blue satin bow.
 */
export function ClosingBloomV2({ onOpenStudio }: ClosingBloomV2Props) {
  return (
    <section
      aria-labelledby="final-bloom-v2-heading"
      className="relative w-full overflow-hidden bg-[#F7F1E7] pt-20 pb-24 sm:pt-28 sm:pb-32"
    >
      {/* Subtle porcelain radial lighting behind the closing paper bouquet composition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 64% 58% at 50% 48%, rgba(255,252,246,0.92) 0%, rgba(245,220,229,0.22) 52%, rgba(247,241,231,0) 80%)",
        }}
      />

      <div className="relative mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-14">
        <div className="relative mx-auto flex min-h-[540px] sm:min-h-[600px] flex-col items-center justify-center overflow-hidden rounded-[40px] border border-[#40343F]/10 bg-[#FFFCF6] px-6 py-20 sm:px-14 sm:py-24 shadow-[0_36px_80px_-38px_rgba(64,52,63,0.2)]">
          {/* Photorealistic Folded Korean Wrapping Paper Wings cradling the scene (zero generic flat pastel boxes!) */}
          <img
            src="/assets/cutouts/paper-sheet-ivory.png"
            alt=""
            loading="lazy"
            aria-hidden="true"
            width={720}
            height={960}
            className="pointer-events-none absolute -left-24 sm:-left-10 -bottom-28 w-[300px] sm:w-[400px] lg:w-[450px] -rotate-[26deg] opacity-85"
          />
          <img
            src="/assets/cutouts/paper-sheet-pink.png"
            alt=""
            loading="lazy"
            aria-hidden="true"
            width={720}
            height={960}
            className="pointer-events-none absolute -right-24 sm:-right-10 -bottom-24 w-[310px] sm:w-[410px] lg:w-[460px] rotate-[24deg] opacity-85"
          />

          {/* Photorealistic Botanical Cutouts organically framing the wrapping folds */}
          <img
            src={BOTANICAL_ASSETS.eucalyptusSprig.fallbackPath}
            alt=""
            loading="lazy"
            aria-hidden="true"
            width={340}
            height={453}
            className="pointer-events-none hidden md:block absolute -left-8 -top-6 w-[190px] lg:w-[235px] -rotate-[22deg] opacity-92 drop-shadow-[0_18px_24px_rgba(64,52,63,0.10)]"
          />
          <img
            src={BOTANICAL_ASSETS.ivoryTulip.fallbackPath}
            alt=""
            loading="lazy"
            aria-hidden="true"
            width={280}
            height={373}
            className="pointer-events-none hidden lg:block absolute right-[6%] -top-10 w-[145px] rotate-[24deg] opacity-90"
          />
          <img
            src={BOTANICAL_ASSETS.dustyRose.fallbackPath}
            alt=""
            loading="lazy"
            aria-hidden="true"
            width={320}
            height={426}
            className="pointer-events-none hidden md:block absolute left-[4%] -bottom-10 w-[165px] lg:w-[205px] -rotate-[18deg] opacity-95 drop-shadow-[0_22px_28px_rgba(64,52,63,0.12)]"
          />
          <img
            src={BOTANICAL_ASSETS.blushPeony.fallbackPath}
            alt=""
            loading="lazy"
            aria-hidden="true"
            width={320}
            height={426}
            className="pointer-events-none hidden md:block absolute right-[3%] -bottom-12 w-[185px] lg:w-[225px] rotate-[16deg] opacity-95 drop-shadow-[0_22px_28px_rgba(64,52,63,0.12)]"
          />

          {/* Central Editorial Closing Composition */}
          <div className="relative z-10 mx-auto max-w-[660px] text-center">
            <p className="text-[0.74rem] font-medium uppercase tracking-[0.24em] text-[#9C657A]">
              06 — <span lang="en">Your Turn to Bloom</span>
            </p>
            <h2
              id="final-bloom-v2-heading"
              lang="en"
              className="mt-4 font-editorial text-[3.1rem] sm:text-[4.3rem] lg:text-[5.2rem] font-normal leading-[0.94] tracking-[-0.025em] text-[#40343F]"
            >
              Every petal holds{" "}
              <span className="italic text-[#9C657A]">your story.</span>
            </h2>
            <p className="mt-5 text-[0.98rem] sm:text-[1.08rem] leading-relaxed text-[#40343F]/80">
              Pilih tangkai segar, lipatan kertas matte Korea, hingga simpul pita
              satin dan sepucuk kartu ucapan — kini giliranmu merangkai buket yang
              benar-benar milikmu.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={() =>
                  onOpenStudio({ source: "V2 Section 06 — Kreasikan Buketmu" })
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

            {/* Photorealistic Satin Ribbon Blue Bow anchoring the closing story */}
            <div className="mt-10 flex justify-center">
              <img
                src="/assets/cutouts/satin-bow-blue.png"
                alt=""
                loading="lazy"
                aria-hidden="true"
                width={361}
                height={358}
                className="w-[110px] sm:w-[132px] h-auto opacity-95 drop-shadow-[0_14px_20px_rgba(64,52,63,0.14)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

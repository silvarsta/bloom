"use client";

import { useState } from "react";
import { ArrowUpRight, Heart } from "lucide-react";
import { BOTANICAL_ASSETS, FEELING_OPTIONS } from "@/data/bloomData";

interface FlowerFeelingsSectionProps {
  onOpenStudio: (context?: {
    source?: string;
    preset?: string;
    feeling?: string;
  }) => void;
}

export function FlowerFeelingsSection({
  onOpenStudio,
}: FlowerFeelingsSectionProps) {
  const [selectedId, setSelectedId] = useState(FEELING_OPTIONS[0].id);
  const current =
    FEELING_OPTIONS.find((item) => item.id === selectedId) ??
    FEELING_OPTIONS[0];

  return (
    <section
      id="pesan-bunga"
      aria-labelledby="feelings-heading"
      className="relative w-full overflow-hidden bg-[#FFFCF6] py-24 sm:py-32 lg:py-36"
    >
      {/* Subtle tint shifting gently with the selected emotion */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/3 h-[440px] w-[440px] rounded-full opacity-45 blur-3xl transition-colors duration-700"
        style={{ backgroundColor: current.accentTint }}
      />

      <div className="relative mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-14">
        {/* Section header */}
        <div className="max-w-[680px]">
          <p className="text-[0.72rem] uppercase tracking-[0.22em] text-[#9C657A]">
            05 — <span lang="en">Flowers for Your Feelings</span>
          </p>
          <h2
            id="feelings-heading"
            lang="en"
            className="mt-3 font-editorial text-[2.7rem] sm:text-[3.7rem] lg:text-[4.4rem] font-normal leading-[0.98] tracking-[-0.02em] text-[#40343F]"
          >
            What would you{" "}
            <span className="italic text-[#9C657A]">like to say?</span>
          </h2>
          <p className="mt-4 text-[0.96rem] leading-relaxed text-[#6B5B69]">
            Setiap buket dimulai dari satu kalimat yang ingin kamu titipkan. Pilih ungkapan di bawah ini untuk melihat surat dan paduan bunga yang menyertainya.
          </p>
        </div>

        {/* Interactive Letter & Stationery Atelier Composition */}
        <div className="mt-12 lg:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left column: 4 emotional message choices */}
          <div className="lg:col-span-5 space-y-3" role="radiogroup" aria-label="Pilih pesan untuk kartu ucapan">
            {FEELING_OPTIONS.map((option, idx) => {
              const isSelected = option.id === current.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => setSelectedId(option.id)}
                  className={`group w-full text-left rounded-[22px] px-6 py-5 transition-all duration-300 border cursor-pointer ${
                    isSelected
                      ? "bg-[#F7F1E7] border-[#BD8499]/55 shadow-[0_18px_40px_-24px_rgba(64,52,63,0.22)]"
                      : "bg-[#FFFCF6] border-[#40343F]/10 hover:border-[#BD8499]/40 hover:bg-[#FAF5EE]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-editorial italic text-sm text-[#9C657A]">
                      0{idx + 1}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-3 w-3 rounded-full transition-transform duration-300"
                      style={{
                        backgroundColor: isSelected
                          ? option.waxSealColor
                          : "rgba(64,52,63,0.14)",
                        transform: isSelected ? "scale(1.15)" : "scale(1)",
                      }}
                    />
                  </div>
                  <p
                    lang="en"
                    className="mt-1.5 font-editorial text-[1.75rem] sm:text-[2rem] leading-tight text-[#40343F]"
                  >
                    &ldquo;{option.englishPhrase}&rdquo;
                  </p>
                  <p className="mt-1 text-[0.84rem] text-[#6B5B69]">
                    {option.indonesianMeaning}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right column: Photorealistic envelope still-life + dynamic handwritten stationery + paired bouquet */}
          <div className="lg:col-span-7 relative">
            {/* Editorial still-life envelope base image */}
            <div className="relative overflow-hidden rounded-[28px] bg-[#F7F1E7] border border-[#40343F]/8 shadow-[0_28px_60px_-30px_rgba(64,52,63,0.2)]">
              <img
                src="/assets/editorial/feelings-envelope.png"
                alt="Amplop kertas katun buatan tangan dengan segel lilin dusty rose, tangkai mawar, tulip gading, eucalyptus, dan pita satin biru pucat"
                loading="lazy"
                width={1100}
                height={825}
                className="h-[230px] sm:h-[290px] w-full object-cover"
              />

              {/* Tactile cotton-paper stationery card overlapping the still life */}
              <div
                key={current.id}
                aria-live="polite"
                className="relative -mt-10 mx-4 sm:mx-8 mb-6 sm:mb-8 rounded-[22px] bg-[#FFFCF6] border border-[#40343F]/10 p-6 sm:p-8 shadow-[0_20px_48px_-24px_rgba(64,52,63,0.22)]"
              >
                {/* Embossed wax seal emblem */}
                <div
                  aria-hidden="true"
                  className="absolute -top-6 right-6 sm:right-8 flex h-12 w-12 items-center justify-center rounded-full text-[#FFFCF6] shadow-md transition-colors duration-500"
                  style={{ backgroundColor: current.waxSealColor }}
                >
                  <Heart className="h-4 w-4 fill-current" />
                </div>

                <p className="text-[0.7rem] uppercase tracking-[0.2em] text-[#9C657A]">
                  Kartu Pesan Atelier
                </p>
                <p className="mt-3 font-editorial italic text-[1.45rem] sm:text-[1.65rem] text-[#40343F]">
                  {current.letterSalutation}
                </p>
                <p className="mt-2.5 text-[0.94rem] leading-relaxed text-[#40343F]/82">
                  {current.letterBody}
                </p>
                <p className="mt-4 font-editorial italic text-[1.15rem] text-[#9C657A]">
                  — {current.letterSignoff}
                </p>

                {/* Live-updated paired bouquet inspiration */}
                <div className="mt-6 pt-6 border-t border-[#40343F]/10 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                  <div className="sm:col-span-4">
                    <div className="aspect-[3/4] max-w-[140px] sm:max-w-none overflow-hidden rounded-2xl bg-[#EFE6D8]">
                      <img
                        src={current.image}
                        alt={`Rekomendasi buket: ${current.recommendedBouquet}`}
                        loading="lazy"
                        width={420}
                        height={560}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                  <div className="sm:col-span-8">
                    <p className="text-[0.7rem] uppercase tracking-[0.16em] text-[#9C657A]">
                      Rekomendasi Buket untuk Pesan Ini
                    </p>
                    <h3 className="mt-1 font-editorial text-[1.5rem] leading-snug text-[#40343F]">
                      {current.recommendedBouquet}
                    </h3>
                    <p className="mt-2 text-[0.84rem] text-[#40343F]/80">
                      <span className="text-[#6B5B69]">Kelopak: </span>
                      {current.floralRecipe}
                    </p>
                    <p className="mt-1 text-[0.82rem] text-[#6B5B69]">
                      {current.paperAndRibbon}
                    </p>

                    <button
                      type="button"
                      onClick={() =>
                        onOpenStudio({
                          source: "Flowers for Your Feelings",
                          preset: current.recommendedBouquet,
                          feeling: `"${current.englishPhrase}"`,
                        })
                      }
                      className="mt-5 bloom-cta-primary cursor-pointer"
                    >
                      <span>Rangkai Buket untuk Pesan Ini</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Delicate overlapping loose floral accent extending past edge on desktop */}
            <img
              src={BOTANICAL_ASSETS.dustyRose.fallbackPath}
              alt=""
              loading="lazy"
              aria-hidden="true"
              width={240}
              height={320}
              className="pointer-events-none hidden xl:block absolute -right-14 -bottom-10 w-[155px] rotate-[18deg] drop-shadow-[0_20px_28px_rgba(64,52,63,0.14)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

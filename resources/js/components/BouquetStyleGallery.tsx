"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { BOUQUET_STYLES } from "@/data/bloomData";

interface BouquetStyleGalleryProps {
  onOpenStudio: (context?: { source?: string; preset?: string }) => void;
}

export function BouquetStyleGallery({
  onOpenStudio,
}: BouquetStyleGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const total = BOUQUET_STYLES.length;
  const activeStyle = BOUQUET_STYLES[activeIndex];
  const nextIndex = (activeIndex + 1) % total;
  const prevIndex = (activeIndex - 1 + total) % total;
  const nextStyle = BOUQUET_STYLES[nextIndex];

  const handlePrev = () => setActiveIndex(prevIndex);
  const handleNext = () => setActiveIndex(nextIndex);

  const frameClass =
    activeStyle.proportions === "tall"
      ? "aspect-[3/4] max-w-[490px]"
      : activeStyle.proportions === "petite"
        ? "aspect-[4/4.6] max-w-[440px]"
        : activeStyle.proportions === "wide"
          ? "aspect-[4/4.3] max-w-[520px]"
          : "aspect-[3.2/4] max-w-[470px]";

  return (
    <section
      id="gaya-buket"
      aria-labelledby="style-gallery-heading"
      className="relative w-full overflow-hidden bg-[#FFFCF6] py-24 sm:py-32 lg:py-36"
    >
      {/* Subtle organic tonal wash behind the active bouquet */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-12%] top-[14%] h-[540px] w-[540px] rounded-full opacity-45 blur-3xl transition-colors duration-700"
        style={{ backgroundColor: activeStyle.accentColor }}
      />

      <div className="relative mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-14">
        {/* Editorial section header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-6 pb-12 lg:pb-16 border-b border-[#40343F]/10">
          <div className="lg:col-span-7">
            <p className="text-[0.72rem] uppercase tracking-[0.22em] text-[#9C657A]">
              03 — <span lang="en">Find Your Floral Style</span>
            </p>
            <h2
              id="style-gallery-heading"
              className="mt-3 font-editorial text-[2.6rem] sm:text-[3.5rem] lg:text-[4.2rem] font-normal leading-[0.98] tracking-[-0.02em] text-[#40343F]"
            >
              Enam siluet khas,{" "}
              <span className="italic text-[#9C657A]">satu rasa personal.</span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:text-right flex flex-col lg:items-end justify-between gap-5">
            <p className="max-w-[380px] text-[0.94rem] leading-relaxed text-[#6B5B69]">
              Setiap gaya memiliki proporsi, irama lipatan kertas, dan suasana berbeda. Pilih karakter yang paling dekat dengan ceritamu.
            </p>

            <div className="flex items-center gap-3">
              <span className="font-editorial italic text-xl text-[#9C657A] mr-2">
                0{activeIndex + 1}{" "}
                <span className="text-[#40343F]/35">/ 0{total}</span>
              </span>
              <button
                type="button"
                onClick={handlePrev}
                aria-label={`Lihat gaya sebelumnya: ${BOUQUET_STYLES[prevIndex].name}`}
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#40343F]/20 bg-[#FFFCF6] text-[#40343F] transition-colors hover:bg-[#F5DCE5] hover:border-[#BD8499] cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label={`Lihat gaya berikutnya: ${nextStyle.name}`}
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#40343F]/20 bg-[#FFFCF6] text-[#40343F] transition-colors hover:bg-[#F5DCE5] hover:border-[#BD8499] cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Asymmetric editorial lookbook composition */}
        <div className="mt-12 lg:mt-16 grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-8">
          {/* Left column: Editorial style index + active style copy */}
          <div className="order-2 lg:order-1 lg:col-span-5 flex flex-col justify-between">
            {/* Restrained editorial index list */}
            <nav aria-label="Pilih gaya buket" className="mb-8">
              <ul className="flex flex-wrap gap-x-5 gap-y-2.5 lg:flex-col lg:gap-y-1.5">
                {BOUQUET_STYLES.map((style, idx) => {
                  const isCurrent = idx === activeIndex;
                  return (
                    <li key={style.id}>
                      <button
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-current={isCurrent ? "true" : undefined}
                        className={`group inline-flex items-baseline gap-3 py-1 text-left transition-all cursor-pointer ${
                          isCurrent
                            ? "text-[#40343F]"
                            : "text-[#6B5B69]/65 hover:text-[#40343F]"
                        }`}
                      >
                        <span className="font-editorial italic text-sm text-[#9C657A]">
                          0{idx + 1}
                        </span>
                        <span
                          lang="en"
                          className={`font-editorial text-[1.45rem] sm:text-[1.75rem] leading-tight transition-transform duration-300 ${
                            isCurrent
                              ? "font-medium translate-x-1"
                              : "font-normal group-hover:translate-x-1"
                          }`}
                        >
                          {style.name}
                        </span>
                        {isCurrent && (
                          <span className="hidden sm:inline text-[0.74rem] uppercase tracking-[0.14em] text-[#9C657A] ml-1">
                            — {style.indonesianTag}
                          </span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Active bouquet narrative */}
            <div
              key={activeStyle.id}
              className="border-t border-[#40343F]/12 pt-7"
            >
              <div className="flex items-center gap-3">
                <span
                  lang="en"
                  className="font-editorial italic text-xl text-[#9C657A]"
                >
                  {activeStyle.subtitle}
                </span>
                <span className="h-px flex-1 bg-[#40343F]/10" aria-hidden="true" />
                <div className="flex items-center gap-1.5" aria-label="Palet warna gaya ini">
                  {activeStyle.paletteNotes.map((hex) => (
                    <span
                      key={hex}
                      className="h-3.5 w-3.5 rounded-full border border-[#40343F]/18"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
              </div>

              <p className="mt-4 text-[0.98rem] leading-relaxed text-[#40343F]/85">
                {activeStyle.description}
              </p>

              <p className="mt-3.5 text-[0.8rem] tracking-[0.03em] text-[#6B5B69]">
                Komposisi: {activeStyle.flowerList}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onOpenStudio({
                      source: "Gaya Buket",
                      preset: activeStyle.name,
                    })
                  }
                  className="bloom-cta-primary cursor-pointer"
                >
                  <span>Kustomisasi Gaya {activeStyle.name}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Center-Right: Large staggered editorial photograph + overlapping next-style peek */}
          <div className="order-1 lg:order-2 lg:col-span-7 relative flex items-center justify-center lg:justify-start lg:pl-8">
            {/* Primary large photograph */}
            <figure
              className={`relative w-full ${frameClass} transition-all duration-700`}
            >
              <div className="relative h-full w-full overflow-hidden rounded-[28px] rounded-tr-[92px] bg-[#F4ECE2] shadow-[0_32px_68px_-28px_rgba(64,52,63,0.24)]">
                {BOUQUET_STYLES.map((style, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <img
                      key={style.id}
                      src={style.image}
                      alt={`Buket gaya ${style.name} — ${style.flowerList}`}
                      loading={idx === 0 ? "eager" : "lazy"}
                      fetchPriority={idx === 0 ? undefined : "low"}
                      width={825}
                      height={1100}
                      className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out ${
                        isActive
                          ? "opacity-100 scale-100"
                          : "opacity-0 scale-[1.04] pointer-events-none"
                      }`}
                    />
                  );
                })}
              </div>

              {/* Subtle floating atelier plate caption extending beyond frame */}
              <figcaption className="mt-4 lg:mt-0 lg:absolute lg:-bottom-6 lg:-left-8 rounded-2xl bg-[#FFFCF6] border border-[#40343F]/10 px-5 py-3.5 shadow-[0_16px_34px_-16px_rgba(64,52,63,0.16)]">
                <p className="text-[0.68rem] uppercase tracking-[0.2em] text-[#9C657A]">
                  Arsip Siluet 0{activeIndex + 1}
                </p>
                <p lang="en" className="font-editorial text-xl text-[#40343F]">
                  {activeStyle.name}
                </p>
              </figcaption>
            </figure>

            {/* Asymmetrical peeking next bouquet photograph (desktop editorial depth) */}
            <button
              type="button"
              onClick={handleNext}
              aria-label={`Beralih ke gaya berikutnya: ${nextStyle.name}`}
              className="group hidden xl:block absolute -right-4 top-1/2 -translate-y-1/2 w-[210px] aspect-[3/4] overflow-hidden rounded-[22px] rounded-bl-[60px] border-4 border-[#FFFCF6] bg-[#F4ECE2] shadow-[0_24px_48px_-20px_rgba(64,52,63,0.22)] transition-transform duration-500 hover:-translate-y-[53%] cursor-pointer"
            >
              <img
                src={nextStyle.image}
                alt=""
                loading="lazy"
                width={420}
                height={560}
                className="h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#40343F]/75 via-[#40343F]/25 to-transparent p-4 text-left text-[#FFFCF6]">
                <span className="block text-[0.65rem] uppercase tracking-[0.18em] text-[#F5DCE5]">
                  Berikutnya
                </span>
                <span lang="en" className="font-editorial text-lg leading-tight">
                  {nextStyle.name}
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

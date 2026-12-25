"use client";

import { useState } from "react";
import { Sparkles, ArrowUpRight } from "lucide-react";
import { INSPIRATION_WALL_ITEMS, InspirationItem } from "@/data/bloomData";

interface InspirationWallProps {
  onOpenStudio: (context?: { source?: string; preset?: string }) => void;
}

const OCCASIONS: Array<"Semua" | InspirationItem["occasion"]> = [
  "Semua",
  "Romantis",
  "Ulang Tahun",
  "Wisuda",
  "Apresiasi",
  "Keseharian",
];

export function InspirationWall({ onOpenStudio }: InspirationWallProps) {
  const [selectedOccasion, setSelectedOccasion] = useState<
    "Semua" | InspirationItem["occasion"]
  >("Semua");

  const visibleItems =
    selectedOccasion === "Semua"
      ? INSPIRATION_WALL_ITEMS
      : INSPIRATION_WALL_ITEMS.filter(
          (item) => item.occasion === selectedOccasion
        );

  return (
    <section
      id="inspirasi"
      aria-labelledby="inspiration-wall-heading"
      className="relative w-full bg-[#F7F1E7] py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-14">
        {/* Editorial moodboard header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-8">
          <div className="lg:col-span-6">
            <p className="text-[0.72rem] uppercase tracking-[0.22em] text-[#9C657A]">
              04 — <span lang="en">The Inspiration Wall</span>
            </p>
            <h2
              id="inspiration-wall-heading"
              className="mt-3 font-editorial text-[2.6rem] sm:text-[3.5rem] lg:text-[4.2rem] font-normal leading-[0.98] tracking-[-0.02em] text-[#40343F]"
            >
              Dinding moodboard{" "}
              <span className="italic text-[#9C657A]">di sudut atelier.</span>
            </h2>
          </div>

          <div className="lg:col-span-6 lg:flex lg:flex-col lg:items-end">
            <p className="max-w-[420px] text-[0.94rem] leading-relaxed text-[#6B5B69] lg:text-right">
              Temukan paduan kelopak untuk ulang tahun, wisuda, ucapan terima kasih, atau hari biasa. Klik rangkaian mana pun untuk meramunya ulang.
            </p>

            {/* Restrained editorial occasion filter */}
            <div
              role="group"
              aria-label="Saring inspirasi berdasarkan momen"
              className="mt-6 flex flex-wrap gap-2 lg:justify-end"
            >
              {OCCASIONS.map((occ) => {
                const active = selectedOccasion === occ;
                return (
                  <button
                    key={occ}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedOccasion(occ)}
                    className={`min-h-[38px] rounded-full px-4 py-1.5 text-[0.82rem] transition-colors cursor-pointer ${
                      active
                        ? "bg-[#40343F] text-[#FFFCF6]"
                        : "bg-[#FFFCF6]/80 text-[#40343F]/80 border border-[#40343F]/12 hover:bg-[#F5DCE5]/70"
                    }`}
                  >
                    {occ}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Asymmetrical curated atelier moodboard grid (clean single/two column on mobile, staggered editorial on desktop) */}
        <div className="mt-14 lg:mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-y-12 sm:gap-x-8 lg:gap-x-10 lg:gap-y-14 items-start">
          {visibleItems.map((item, idx) => {
            // Varied editorial column spans on desktop so it never looks like a uniform card grid
            const colSpan =
              visibleItems.length <= 2
                ? "lg:col-span-5 lg:col-start-2"
                : idx % 3 === 0
                  ? "lg:col-span-4"
                  : idx % 3 === 1
                    ? "lg:col-span-4"
                    : "lg:col-span-4";

            const stagger =
              selectedOccasion === "Semua" ? item.offsetClass : "";

            return (
              <article
                key={item.id}
                className={`group relative ${colSpan} ${stagger}`}
              >
                <figure className="relative">
                  <div
                    className={`relative w-full ${item.aspectClass} overflow-hidden rounded-[22px] bg-[#EFE6D8] shadow-[0_24px_48px_-28px_rgba(64,52,63,0.22)]`}
                  >
                    <img
                      src={item.image}
                      alt={`${item.title} — buket ${item.occasion.toLowerCase()} dengan ${item.flowers}`}
                      loading="lazy"
                      width={825}
                      height={1050}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />

                    {/* Subtle warm editorial hover scrim + functional Remix CTA */}
                    <div className="absolute inset-0 flex flex-col justify-between p-5 bg-gradient-to-t from-[#40343F]/68 via-[#40343F]/10 to-transparent opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100 transition-opacity duration-400">
                      <div className="flex justify-end">
                        <span className="rounded-full bg-[#FFFCF6]/90 px-3 py-1 text-[0.7rem] uppercase tracking-[0.14em] text-[#40343F]">
                          {item.occasion}
                        </span>
                      </div>

                      <div className="flex items-end justify-between gap-3">
                        <button
                          type="button"
                          onClick={() =>
                            onOpenStudio({
                              source: `Dinding Inspirasi — ${item.title}`,
                              preset: `${item.title} (${item.presetStyle})`,
                            })
                          }
                          aria-label={`Remix This Bouquet: ${item.title}`}
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#FFFCF6] px-4 py-2.5 text-[0.82rem] font-medium text-[#40343F] shadow-md transition-colors hover:bg-[#F5DCE5] cursor-pointer"
                        >
                          <Sparkles
                            className="h-3.5 w-3.5 text-[#9C657A]"
                            aria-hidden="true"
                          />
                          <span lang="en">Remix This Bouquet</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Restrained atelier caption underneath */}
                  <figcaption className="mt-4 px-1">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-editorial text-[1.45rem] font-medium text-[#40343F]">
                        {item.title}
                      </h3>
                      <span className="text-[0.72rem] uppercase tracking-[0.14em] text-[#9C657A]">
                        {item.occasion}
                      </span>
                    </div>
                    <p className="mt-1 text-[0.86rem] leading-relaxed text-[#6B5B69]">
                      {item.caption}
                    </p>
                    <p className="mt-1.5 text-[0.75rem] text-[#A18A76]">
                      {item.flowers}
                    </p>
                  </figcaption>
                </figure>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

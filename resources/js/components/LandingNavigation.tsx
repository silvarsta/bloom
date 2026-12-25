"use client";

import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

interface LandingNavigationProps {
  onOpenStudio: (context?: { source?: string; preset?: string }) => void;
  onOpenGuide: () => void;
}

export function LandingNavigation({
  onOpenStudio,
  onOpenGuide,
}: LandingNavigationProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#FFFCF6]/88 backdrop-blur-md border-b border-[#40343F]/10 py-3.5"
          : "bg-transparent py-5 md:py-6"
      }`}
    >
      <a href="#main-content" className="skip-link visually-hidden">
        Langsung ke konten utama
      </a>

      <div className="mx-auto flex max-w-[1380px] items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Wordmark */}
        <a
          href="#hero"
          className="group inline-flex shrink-0 items-baseline gap-2 text-[#40343F] focus-visible:outline-none whitespace-nowrap"
          aria-label="Bloom Studio — Beranda"
        >
          <span className="font-editorial text-[1.65rem] md:text-[1.85rem] font-medium tracking-[-0.02em] leading-none">
            Bloom
          </span>
          <span className="font-editorial italic text-[1.45rem] md:text-[1.6rem] font-normal text-[#9C657A] leading-none">
            Studio
          </span>
          <span
            aria-hidden="true"
            className="hidden lg:inline-block ml-1 h-1.5 w-1.5 rounded-full bg-[#BD8499]/70 transition-transform duration-300 group-hover:scale-125"
          />
        </a>

        {/* Primary desktop navigation */}
        <nav aria-label="Utama" className="hidden md:flex items-center gap-6 lg:gap-8">
          <ul className="flex items-center gap-5 lg:gap-8 text-[0.875rem] lg:text-[0.9rem] tracking-[0.01em] text-[#40343F]/85">
            <li>
              <a
                href="#bloom-in-motion"
                className="py-2 whitespace-nowrap transition-colors hover:text-[#9C657A]"
              >
                Proses Merangkai
              </a>
            </li>
            <li>
              <a
                href="#gaya-buket"
                className="py-2 whitespace-nowrap transition-colors hover:text-[#9C657A]"
              >
                Gaya Buket
              </a>
            </li>
            <li>
              <a
                href="#inspirasi"
                className="py-2 whitespace-nowrap transition-colors hover:text-[#9C657A]"
              >
                Inspirasi
              </a>
            </li>
            <li>
              <button
                type="button"
                onClick={onOpenGuide}
                className="py-2 whitespace-nowrap transition-colors hover:text-[#9C657A] cursor-pointer"
              >
                Panduan Bunga
              </button>
            </li>
          </ul>

          <button
            type="button"
            onClick={() => onOpenStudio({ source: "Navigasi Atas" })}
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#40343F] px-5 py-2.5 text-[0.875rem] font-medium text-[#FFFCF6] transition-all duration-300 hover:bg-[#9C657A] cursor-pointer min-h-[42px]"
          >
            <span>Mulai Merangkai</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </nav>

        {/* Mobile actions */}
        <div className="flex items-center gap-2.5 md:hidden">
          <button
            type="button"
            onClick={() => onOpenStudio({ source: "Navigasi Mobile" })}
            className="inline-flex items-center rounded-full bg-[#40343F] px-4 py-2 text-[0.8125rem] font-medium text-[#FFFCF6] min-h-[40px]"
          >
            Mulai Merangkai
          </button>
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#40343F]/20 bg-[#FFFCF6]/80 text-[#40343F]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Navigasi Mobile"
          className="md:hidden border-b border-[#40343F]/10 bg-[#FFFCF6]/96 backdrop-blur-md px-6 pt-3 pb-6 shadow-lg"
        >
          <ul className="flex flex-col gap-1 text-[#40343F]">
            <li>
              <a
                href="#bloom-in-motion"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center justify-between border-b border-[#40343F]/8 py-2.5 text-[1rem]"
              >
                <span>Proses Merangkai</span>
                <span className="font-editorial italic text-[#9C657A]">02</span>
              </a>
            </li>
            <li>
              <a
                href="#gaya-buket"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center justify-between border-b border-[#40343F]/8 py-2.5 text-[1rem]"
              >
                <span>Gaya Buket</span>
                <span className="font-editorial italic text-[#9C657A]">03</span>
              </a>
            </li>
            <li>
              <a
                href="#inspirasi"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center justify-between border-b border-[#40343F]/8 py-2.5 text-[1rem]"
              >
                <span>Inspirasi</span>
                <span className="font-editorial italic text-[#9C657A]">04</span>
              </a>
            </li>
            <li>
              <a
                href="#pesan-bunga"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center justify-between border-b border-[#40343F]/8 py-2.5 text-[1rem]"
              >
                <span>Kartu & Perasaan</span>
                <span className="font-editorial italic text-[#9C657A]">05</span>
              </a>
            </li>
            <li>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenGuide();
                }}
                className="flex min-h-[44px] w-full items-center justify-between py-2.5 text-left text-[1rem]"
              >
                <span>Panduan Bunga</span>
                <span className="font-editorial italic text-[#9C657A]">Atelier</span>
              </button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}

"use client";

import { MessageCircle, MapPin, Clock } from "lucide-react";

interface LandingFooterProps {
  onOpenStudio: (context?: { source?: string; preset?: string }) => void;
  onOpenGuide: () => void;
}

/**
 * Integrated editorial atelier footer (flows warmly from Section 06,
 * avoiding a heavy generic dark rectangle).
 */
export function LandingFooter({
  onOpenStudio,
  onOpenGuide,
}: LandingFooterProps) {
  return (
    <footer className="relative w-full bg-[#F7F1E7] border-t border-[#40343F]/10 pt-14 pb-12 text-[#40343F]">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12">
          {/* Brand & poetic note */}
          <div className="md:col-span-5">
            <a href="#hero" className="inline-flex items-baseline gap-2">
              <span className="font-editorial text-[2rem] font-medium tracking-[-0.02em]">
                Bloom
              </span>
              <span className="font-editorial italic text-[1.75rem] text-[#9C657A]">
                Studio
              </span>
            </a>
            <p className="mt-3 max-w-[340px] text-[0.9rem] leading-relaxed text-[#6B5B69]">
              Atelier florist digital bergaya editorial Korea untuk merangkai buket personal dengan bunga segar pilihan setiap hari.
            </p>
          </div>

          {/* Useful navigation */}
          <nav aria-label="Navigasi Footer" className="md:col-span-3">
            <h3 className="text-[0.72rem] uppercase tracking-[0.2em] text-[#9C657A]">
              Jelajahi
            </h3>
            <ul className="mt-4 space-y-2.5 text-[0.9rem] text-[#40343F]/85">
              <li>
                <a href="#bloom-in-motion" className="hover:text-[#9C657A] transition-colors">
                  Proses Merangkai
                </a>
              </li>
              <li>
                <a href="#gaya-buket" className="hover:text-[#9C657A] transition-colors">
                  Gaya Buket
                </a>
              </li>
              <li>
                <a href="#inspirasi" className="hover:text-[#9C657A] transition-colors">
                  Dinding Inspirasi
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenGuide}
                  className="hover:text-[#9C657A] transition-colors cursor-pointer"
                >
                  Panduan Bunga
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenStudio({ source: "Footer — Mulai Merangkai" })}
                  className="hover:text-[#9C657A] transition-colors cursor-pointer"
                >
                  Mulai Merangkai
                </button>
              </li>
            </ul>
          </nav>

          {/* Atelier contact & WhatsApp consultation */}
          <div className="md:col-span-4">
            <h3 className="text-[0.72rem] uppercase tracking-[0.2em] text-[#9C657A]">
              Atelier & Konsultasi
            </h3>
            <ul className="mt-4 space-y-3 text-[0.88rem] text-[#6B5B69]">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-[#9C657A]" aria-hidden="true" />
                <span>Jl. Kemang Selatan VIII No. 14, Jakarta Selatan</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="h-4 w-4 mt-0.5 shrink-0 text-[#9C657A]" aria-hidden="true" />
                <span>Selasa – Minggu, 09.00 – 19.00 WIB</span>
              </li>
            </ul>

            <a
              href="https://wa.me/6281200000000?text=Halo%20Bloom%20Studio%2C%20saya%20ingin%20berkonsultasi%20mengenai%20rangkaian%20buket."
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#40343F]/20 bg-[#FFFCF6] px-4 py-2.5 text-[0.84rem] font-medium text-[#40343F] transition-colors hover:bg-[#CED9B7]/45 hover:border-[#8E9D73]"
            >
              <MessageCircle className="h-4 w-4 text-[#6B7A51]" aria-hidden="true" />
              <span>Konsultasi Florist via WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-[#40343F]/10 pt-6 text-[0.78rem] text-[#6B5B69]">
          <p>&copy; {new Date().getFullYear()} Bloom Studio Atelier. Prototipe Konsep Bloom in Motion.</p>
          <p className="font-editorial italic text-[0.95rem] text-[#9C657A]">
            Crafted petal by petal.
          </p>
        </div>
      </div>
    </footer>
  );
}

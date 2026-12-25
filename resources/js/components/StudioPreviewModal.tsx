"use client";

import { useEffect, useRef } from "react";
import { X, Sparkles, MessageCircle, ArrowRight } from "lucide-react";
import { FLOWER_GUIDE_NOTES } from "@/data/bloomData";

export interface StudioModalContext {
  source?: string;
  preset?: string;
  feeling?: string;
}

interface StudioPreviewModalProps {
  open: boolean;
  context: StudioModalContext | null;
  onClose: () => void;
}

/**
 * Honest prototype entry modal for Bouquet Customization Studio.
 * Uses native <dialog>.showModal() for built-in top-layer focus management.
 */
export function StudioPreviewModal({
  open,
  context,
  onClose,
}: StudioPreviewModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      aria-labelledby="studio-preview-title"
      className="bloom-dialog"
    >
      <div className="relative overflow-hidden rounded-[28px] border border-[#40343F]/12 bg-[#FFFCF6] p-7 sm:p-10 shadow-2xl">
        {/* Soft wrapping-paper tint corner */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-[#F5DCE5]/55 blur-2xl"
        />

        <div className="relative flex items-start justify-between gap-4">
          <div>
            <p className="text-[0.75rem] uppercase tracking-[0.18em] text-[#9C657A]">
              Atelier Preview — Prototipe Tahap 1
            </p>
            <h2
              id="studio-preview-title"
              className="mt-2 font-editorial text-3xl sm:text-4xl font-normal leading-[1.1] text-[#40343F]"
            >
              Ruang Merangkai <span className="italic text-[#9C657A]">Bloom Studio</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup jendela pratinjau studio"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#40343F]/15 text-[#40343F] transition-colors hover:bg-[#F5DCE5]/60 cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <p className="relative mt-4 text-[0.95rem] leading-relaxed text-[#6B5B69]">
          Halaman ini adalah prototipe interaktif untuk memvalidasi pengalaman{" "}
          <span lang="en" className="italic text-[#40343F]">
            Bloom in Motion
          </span>
          . Mesin perangkai buket penuh (pilihan tangkai kustom, ganti kertas secara langsung, dan pratinjau kartu) akan dibangun pada tahap berikutnya.
        </p>

        {/* Active context summary */}
        {(context?.preset || context?.feeling || context?.source) && (
          <div className="relative mt-6 rounded-2xl border border-[#40343F]/10 bg-[#F7F1E7] p-5">
            <div className="flex items-center gap-2 text-[0.75rem] uppercase tracking-[0.15em] text-[#9C657A]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Referensi yang kamu pilih</span>
            </div>
            <dl className="mt-3 grid grid-cols-1 gap-2.5 text-sm sm:grid-cols-2">
              {context.preset && (
                <div>
                  <dt className="text-[#6B5B69]">Gaya / Inspirasi</dt>
                  <dd className="font-medium text-[#40343F]">{context.preset}</dd>
                </div>
              )}
              {context.feeling && (
                <div>
                  <dt className="text-[#6B5B69]">Pesan Kartu</dt>
                  <dd className="font-medium text-[#40343F]">{context.feeling}</dd>
                </div>
              )}
              {context.source && (
                <div>
                  <dt className="text-[#6B5B69]">Titik Masuk</dt>
                  <dd className="font-medium text-[#40343F]">{context.source}</dd>
                </div>
              )}
            </dl>
          </div>
        )}

        <div className="relative mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <a
            href="#inspirasi"
            onClick={onClose}
            className="bloom-cta-secondary text-center"
          >
            <span>Lihat Dinding Inspirasi</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href="https://wa.me/6281200000000?text=Halo%20Bloom%20Studio%2C%20saya%20ingin%20konsultasi%20merangkai%20buket."
            target="_blank"
            rel="noopener noreferrer"
            className="bloom-cta-primary text-center"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Konsultasi via WhatsApp</span>
          </a>
        </div>
      </div>
    </dialog>
  );
}

interface FlowerGuideModalProps {
  open: boolean;
  onClose: () => void;
  onOpenStudio: (context?: StudioModalContext) => void;
}

export function FlowerGuideModal({
  open,
  onClose,
  onOpenStudio,
}: FlowerGuideModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      aria-labelledby="flower-guide-title"
      className="bloom-dialog"
    >
      <div className="relative overflow-hidden rounded-[28px] border border-[#40343F]/12 bg-[#FFFCF6] p-7 sm:p-10 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[0.75rem] uppercase tracking-[0.18em] text-[#9C657A]">
              Catatan Atelier — Panduan Bunga
            </p>
            <h2
              id="flower-guide-title"
              className="mt-2 font-editorial text-3xl sm:text-4xl font-normal leading-[1.1] text-[#40343F]"
            >
              Makna & Perawatan{" "}
              <span className="italic text-[#9C657A]">Kelopak Pilihan</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup panduan bunga"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#40343F]/15 text-[#40343F] transition-colors hover:bg-[#F5DCE5]/60 cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <ul className="mt-6 divide-y divide-[#40343F]/10">
          {FLOWER_GUIDE_NOTES.map((item) => (
            <li key={item.name} className="py-4 first:pt-1 last:pb-1">
              <div className="flex items-start gap-3.5">
                <span
                  aria-hidden="true"
                  className="mt-1.5 h-3.5 w-3.5 shrink-0 rounded-full border border-[#40343F]/15"
                  style={{ backgroundColor: item.swatch }}
                />
                <div>
                  <h3 className="font-editorial text-xl font-medium text-[#40343F]">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-sm text-[#40343F]/85">{item.meaning}</p>
                  <p className="mt-1 text-xs text-[#6B5B69]">
                    Perawatan: {item.care}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-7 flex justify-end">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenStudio({ source: "Panduan Bunga" });
            }}
            className="bloom-cta-primary cursor-pointer"
          >
            <span>Mulai Merangkai dengan Bunga Ini</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </dialog>
  );
}

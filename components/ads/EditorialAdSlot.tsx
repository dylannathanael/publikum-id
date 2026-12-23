import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export type AdVariant =
  | "masthead"
  | "skyscraper"
  | "leaderboard"
  | "in-feed"
  | "in-article";

interface EditorialAdSlotProps {
  variant?: AdVariant;
  slotId?: string;
  className?: string;
}

/**
 * Tasteful, non-intrusive editorial sponsorship & ad placement slot inspired by
 * Bloomberg, NYT, and The Verge: 1px architectural hairlines, Paper Neutral canvas,
 * clear "ADVERTISEMENT" disclosure, zero pop-ups or noisy tabloid clutter.
 */
export function EditorialAdSlot({
  variant = "leaderboard",
  slotId = "PUB-AD-01",
  className = "",
}: EditorialAdSlotProps) {
  if (variant === "masthead") {
    return (
      <section
        aria-label="Ruang Iklan Utama"
        data-ad-slot={slotId}
        className={`border-b border-[#E4E4E7] dark:border-[#27272A] bg-[#F4F4F0]/75 dark:bg-[#111114] ${className}`}
      >
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-3">
          <div className="border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#0B0B0D] px-4 sm:px-6 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3.5 min-w-0">
              <span className="shrink-0 border border-[#E4E4E7] dark:border-[#27272A] bg-[#F4F4F0] dark:bg-[#141418] px-2 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#52525B] dark:text-[#A1A1AA]">
                AD • 970×90
              </span>
              <div className="min-w-0">
                <p className="font-display text-xs sm:text-sm font-extrabold tracking-[-0.02em] truncate">
                  PUBLIKUM Masthead Partner — Ruang Iklan Premium di Bawah Navigasi
                </p>
                <p className="hidden md:block text-[11px] text-[#52525B] dark:text-[#A1A1AA] truncate">
                  Tampil di seluruh halaman publikum.id dengan desain editorial bersih tanpa pop-up.
                </p>
              </div>
            </div>
            <Link
              href="/profil#kerjasama"
              className="shrink-0 inline-flex items-center gap-1 border border-[#0B0B0D] dark:border-white px-3 py-1.5 font-display text-[10px] font-extrabold uppercase tracking-[0.08em] hover:bg-[#E11D2E] hover:border-[#E11D2E] hover:text-white transition-colors"
            >
              Pasang Iklan
              <ArrowUpRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </section>
    );
  }

  if (variant === "skyscraper") {
    return (
      <aside
        aria-label="Ruang Iklan Vertikal"
        data-ad-slot={slotId}
        className={`w-[152px] shrink-0 ${className}`}
      >
        <div className="sticky top-24 border border-[#E4E4E7] dark:border-[#27272A] bg-[#F4F4F0] dark:bg-[#141418] h-[560px] p-4 flex flex-col justify-between text-center">
          <div>
            <span className="block font-mono text-[9px] uppercase tracking-[0.16em] text-[#52525B] dark:text-[#A1A1AA]">
              Advertisement
            </span>
            <span className="mt-1 inline-block border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#0B0B0D] px-2 py-0.5 font-mono text-[9px] font-bold text-[#E11D2E]">
              160 × 600
            </span>
          </div>

          <div className="space-y-3 my-auto">
            <div className="mx-auto h-8 w-[2px] bg-[#E11D2E]" />
            <p className="font-display text-xs font-extrabold uppercase tracking-[0.05em] leading-snug text-[#0B0B0D] dark:text-white">
              Ruang Iklan Vertikal
            </p>
            <p className="font-editorial italic text-[11px] leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
              Skyscraper sticky editorial — mendampingi pembaca tanpa menutupi teks berita.
            </p>
            <span className="block font-mono text-[9px] text-[#52525B] dark:text-[#A1A1AA]">
              {slotId}
            </span>
          </div>

          <Link
            href="/profil#kerjasama"
            className="block w-full bg-[#0B0B0D] dark:bg-white py-2 font-display text-[10px] font-extrabold uppercase tracking-[0.08em] text-white dark:text-[#0B0B0D] hover:bg-[#E11D2E] dark:hover:bg-[#E11D2E] dark:hover:text-white transition-colors"
          >
            Media Kit ↗
          </Link>
        </div>
      </aside>
    );
  }
  if (variant === "in-article") {
    return (
      <aside
        aria-label="Ruang Iklan"
        data-ad-slot={slotId}
        className={`my-9 border border-[#E4E4E7] dark:border-[#27272A] bg-[#F4F4F0] dark:bg-[#141418] p-5 sm:p-6 ${className}`}
      >
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E4E4E7] dark:border-[#27272A]">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#52525B] dark:text-[#A1A1AA]">
            Advertisement • Ruang Mitra Editorial
          </span>
          <span className="font-mono text-[10px] text-[#52525B] dark:text-[#A1A1AA]">
            {slotId}
          </span>
        </div>
        <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="max-w-lg">
            <p className="font-display text-base font-extrabold tracking-[-0.02em] text-[#0B0B0D] dark:text-white">
              Jangkau Pembaca Muda Urban &amp; Pengambil Keputusan Indonesia
            </p>
            <p className="mt-1 font-editorial italic text-sm text-[#52525B] dark:text-[#A1A1AA]">
              Penempatan iklan bersih tanpa gangguan pop-up, terintegrasi rapi
              dengan standar tata letak PUBLIKUM.
            </p>
          </div>
          <Link
            href="/profil#kerjasama"
            className="shrink-0 inline-flex items-center gap-1.5 border border-[#0B0B0D] dark:border-white px-3.5 py-2 font-display text-[11px] font-bold uppercase tracking-[0.08em] text-[#0B0B0D] dark:text-white hover:bg-[#0B0B0D] hover:text-white dark:hover:bg-white dark:hover:text-[#0B0B0D] transition-colors"
          >
            Pasang Iklan
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </aside>
    );
  }

  if (variant === "in-feed") {
    return (
      <section
        aria-label="Ruang Iklan"
        data-ad-slot={slotId}
        className={`border-b border-[#E4E4E7] dark:border-[#27272A] bg-[#F4F4F0]/60 dark:bg-[#111114] py-7 ${className}`}
      >
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#0B0B0D] px-6 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="shrink-0 border border-[#E4E4E7] dark:border-[#27272A] bg-[#F4F4F0] dark:bg-[#141418] px-3 py-1.5 text-center">
                <span className="block font-mono text-[9px] uppercase tracking-[0.16em] text-[#52525B] dark:text-[#A1A1AA]">
                  ADVERTISEMENT
                </span>
                <span className="block font-mono text-[10px] font-bold text-[#E11D2E]">
                  728 × 90
                </span>
              </div>
              <div>
                <p className="font-display text-sm sm:text-base font-extrabold tracking-[-0.02em]">
                  Ruang Kolaborasi Brand &amp; Sponsor Rubrik PUBLIKUM
                </p>
                <p className="mt-0.5 text-xs text-[#52525B] dark:text-[#A1A1AA]">
                  Format Native Banner &amp; Brand Story — dirancang tenang,
                  cepat dimuat, dan tidak menutupi berita.
                </p>
              </div>
            </div>
            <Link
              href="/profil#kerjasama"
              className="shrink-0 inline-flex items-center gap-1.5 font-display text-[11px] font-bold uppercase tracking-[0.09em] text-[#E11D2E] hover:underline"
            >
              Media Kit
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    );
  }

  // Default: Leaderboard (970x90 responsive architectural container)
  return (
    <section
      aria-label="Ruang Iklan"
      data-ad-slot={slotId}
      className={`border-b border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#0B0B0D] py-6 ${className}`}
    >
      <div className="mx-auto max-w-[1040px] px-4 sm:px-6">
        <div className="flex items-center justify-between mb-1.5">
          <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#52525B] dark:text-[#A1A1AA]">
            Advertisement
          </span>
          <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-[#52525B] dark:text-[#A1A1AA]">
            Slot {slotId} • 970 × 90
          </span>
        </div>
        <div className="border border-[#E4E4E7] dark:border-[#27272A] bg-[#F4F4F0] dark:bg-[#141418] px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="font-display text-sm sm:text-base font-extrabold tracking-[-0.02em] text-[#0B0B0D] dark:text-white">
              PUBLIKUM Partner Space — Iklan Editorial Tanpa Gangguan Visual
            </p>
            <p className="mt-0.5 font-editorial italic text-xs sm:text-sm text-[#52525B] dark:text-[#A1A1AA]">
              Tersedia untuk kampanye korporasi, finansial, teknologi, dan
              inisiatif publik di publikum.id.
            </p>
          </div>
          <Link
            href="/profil#kerjasama"
            className="shrink-0 inline-flex items-center gap-1.5 bg-[#0B0B0D] dark:bg-white px-4 py-2 font-display text-[11px] font-extrabold uppercase tracking-[0.08em] text-white dark:text-[#0B0B0D] hover:bg-[#E11D2E] dark:hover:bg-[#E11D2E] dark:hover:text-white transition-colors"
          >
            Info Iklan
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

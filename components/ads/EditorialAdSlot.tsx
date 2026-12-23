import React from "react";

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
 * Real Direct-Ad Editorial Placements for PUBLIKUM (publikum.id):
 * - Masthead & Leaderboard: Spark Solution Indonesia (/images/ads/spark-solution-leaderboard.jpg)
 * - Left & Right Vertical Skyscrapers: IMAPPI (/images/ads/imappi-skyscraper.jpg)
 * - In-Feed & In-Article Partner Card: PROFFICE (/images/ads/proffice-in-article.jpg)
 */
export function EditorialAdSlot({
  variant = "leaderboard",
  slotId = "PUB-AD-01",
  className = "",
}: EditorialAdSlotProps) {
  if (variant === "masthead") {
    return (
      <section
        aria-label="Iklan Spark Solution Indonesia"
        data-ad-slot={slotId}
        className={`border-b border-[#E4E4E7] dark:border-[#27272A] bg-[#F4F4F0]/75 dark:bg-[#111114] ${className}`}
      >
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center justify-between mb-1">
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#52525B] dark:text-[#A1A1AA]">
              Advertisement • Spark Solution Indonesia
            </span>
            <span className="font-mono text-[9px] text-[#52525B] dark:text-[#A1A1AA]">
              {slotId}
            </span>
          </div>
          <a
            href="https://sparksolution.id"
            target="_blank"
            rel="noopener noreferrer"
            className="block overflow-hidden border border-[#E4E4E7] dark:border-[#27272A] bg-white hover:opacity-95 transition-opacity"
          >
            <img
              src="/images/ads/spark-solution-leaderboard.jpg"
              alt="Spark Solution Indonesia — Legal, HR, & Strategi Bisnis dalam Satu Retainer"
              className="w-full h-auto block object-cover"
              loading="eager"
            />
          </a>
        </div>
      </section>
    );
  }

  if (variant === "skyscraper") {
    return (
      <aside
        aria-label="Iklan Vertikal IMAPPI"
        data-ad-slot={slotId}
        className={`w-[160px] shrink-0 ${className}`}
      >
        <div className="sticky top-24">
          <div className="flex items-center justify-between mb-1">
            <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-[#52525B] dark:text-[#A1A1AA]">
              Advertisement
            </span>
            <span className="font-mono text-[8px] text-[#52525B] dark:text-[#A1A1AA]">
              IMAPPI
            </span>
          </div>
          <a
            href="https://imappi.id"
            target="_blank"
            rel="noopener noreferrer"
            className="block overflow-hidden border border-[#E4E4E7] dark:border-[#27272A] bg-white hover:opacity-95 transition-opacity"
          >
            <img
              src="/images/ads/imappi-skyscraper.jpg"
              alt="IMAPPI — Satu Wadah Gotong Royong Profesional & Pengusaha"
              className="w-full h-auto block object-cover"
              loading="lazy"
            />
          </a>
        </div>
      </aside>
    );
  }

  if (variant === "in-article") {
    return (
      <aside
        aria-label="Iklan PROFFICE"
        data-ad-slot={slotId}
        className={`my-9 ${className}`}
      >
        <div className="flex items-center justify-between mb-1.5">
          <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#52525B] dark:text-[#A1A1AA]">
            Advertisement • PROFFICE
          </span>
          <span className="font-mono text-[9px] text-[#52525B] dark:text-[#A1A1AA]">
            {slotId}
          </span>
        </div>
        <a
          href="https://proffice.id"
          target="_blank"
          rel="noopener noreferrer"
          className="block overflow-hidden border border-[#E4E4E7] dark:border-[#27272A] bg-white hover:opacity-95 transition-opacity"
        >
          <img
            src="/images/ads/proffice-in-article.jpg"
            alt="PROFFICE — Virtual Office & Serviced Office Siap Pakai untuk Bisnis Naik Kelas"
            className="w-full h-auto block object-cover"
            loading="lazy"
          />
        </a>
      </aside>
    );
  }

  if (variant === "in-feed") {
    return (
      <section
        aria-label="Iklan PROFFICE"
        data-ad-slot={slotId}
        className={`border-b border-[#E4E4E7] dark:border-[#27272A] bg-[#F4F4F0]/60 dark:bg-[#111114] py-7 ${className}`}
      >
        <div className="mx-auto max-w-[1040px] px-4 sm:px-6">
          <div className="flex items-center justify-between mb-1.5">
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#52525B] dark:text-[#A1A1AA]">
              Advertisement • PROFFICE
            </span>
            <span className="font-mono text-[9px] text-[#52525B] dark:text-[#A1A1AA]">
              {slotId}
            </span>
          </div>
          <a
            href="https://proffice.id"
            target="_blank"
            rel="noopener noreferrer"
            className="block overflow-hidden border border-[#E4E4E7] dark:border-[#27272A] bg-white hover:opacity-95 transition-opacity"
          >
            <img
              src="/images/ads/proffice-in-article.jpg"
              alt="PROFFICE — Virtual Office & Serviced Office Siap Pakai untuk Bisnis Naik Kelas"
              className="w-full h-auto block object-cover"
              loading="lazy"
            />
          </a>
        </div>
      </section>
    );
  }

  // Default: Leaderboard (Spark Solution Indonesia)
  return (
    <section
      aria-label="Iklan Spark Solution Indonesia"
      data-ad-slot={slotId}
      className={`border-b border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#0B0B0D] py-6 ${className}`}
    >
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <div className="flex items-center justify-between mb-1.5">
          <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#52525B] dark:text-[#A1A1AA]">
            Advertisement • Spark Solution Indonesia
          </span>
          <span className="font-mono text-[9px] text-[#52525B] dark:text-[#A1A1AA]">
            {slotId}
          </span>
        </div>
        <a
          href="https://sparksolution.id"
          target="_blank"
          rel="noopener noreferrer"
          className="block overflow-hidden border border-[#E4E4E7] dark:border-[#27272A] bg-white hover:opacity-95 transition-opacity"
        >
          <img
            src="/images/ads/spark-solution-leaderboard.jpg"
            alt="Spark Solution Indonesia — Legal, HR, & Strategi Bisnis dalam Satu Retainer"
            className="w-full h-auto block object-cover"
            loading="lazy"
          />
        </a>
      </div>
    </section>
  );
}

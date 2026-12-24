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

interface AdCreative {
  href: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  brand: string;
}

const SPARK: AdCreative = {
  href: "https://sparksolution.id",
  src: "/images/ads/spark-solution-leaderboard.jpg",
  alt: "Spark Solution Indonesia — Legal, HR, & Strategi Bisnis dalam Satu Retainer",
  width: 2000,
  height: 250,
  brand: "Spark Solution Indonesia",
};
const IMAPPI: AdCreative = {
  href: "https://imappi.id",
  src: "/images/ads/imappi-skyscraper.jpg",
  alt: "IMAPPI — Satu Wadah Gotong Royong Profesional & Pengusaha",
  width: 500,
  height: 2000,
  brand: "IMAPPI",
};
const PROFFICE: AdCreative = {
  href: "https://proffice.id",
  src: "/images/ads/proffice-in-article.jpg",
  alt: "PROFFICE — Virtual Office & Serviced Office Siap Pakai untuk Bisnis Naik Kelas",
  width: 2000,
  height: 500,
  brand: "PROFFICE",
};

function Creative({ ad, eager }: { ad: AdCreative; eager?: boolean }) {
  const webpSrc = ad.src.replace(/\.jpg$/, ".webp");
  return (
    <a
      href={ad.href}
      target="_blank"
      rel="sponsored noopener noreferrer"
      className="block overflow-hidden border border-[#E4E4E7] dark:border-[#27272A] bg-white hover:opacity-95 transition-opacity"
      style={{ aspectRatio: `${ad.width} / ${ad.height}` }}
    >
      <picture>
        <source srcSet={webpSrc} type="image/webp" />
        <img
          src={ad.src}
          alt={ad.alt}
          width={ad.width}
          height={ad.height}
          className="w-full h-full block object-cover"
          loading={eager ? "eager" : "lazy"}
          decoding="async"
        />
      </picture>
    </a>
  );
}

const LABEL =
  "block mb-1 font-sans text-[10px] uppercase tracking-[0.14em] text-[#52525B] dark:text-[#A1A1AA]";

/**
 * Direct-ad placements (no internal slot IDs shown to readers).
 * Fixed aspect ratios keep layout stable (no CLS).
 */
export function EditorialAdSlot({
  variant = "leaderboard",
  slotId = "ad",
  className = "",
}: EditorialAdSlotProps) {
  if (variant === "masthead") {
    return (
      <section
        aria-label="Iklan"
        data-ad-slot={slotId}
        className={`border-b border-[#E4E4E7] dark:border-[#27272A] bg-[#F4F4F0]/75 dark:bg-[#111114] ${className}`}
      >
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-3">
          <span className={LABEL}>Iklan</span>
          <Creative ad={SPARK} eager />
        </div>
      </section>
    );
  }

  if (variant === "skyscraper") {
    return (
      <aside
        aria-label="Iklan"
        data-ad-slot={slotId}
        className={`w-[160px] shrink-0 ${className}`}
      >
        <div className="sticky top-24">
          <span className={LABEL}>Iklan</span>
          <Creative ad={IMAPPI} />
        </div>
      </aside>
    );
  }

  if (variant === "in-article") {
    return (
      <aside aria-label="Iklan" data-ad-slot={slotId} className={`my-9 ${className}`}>
        <span className={LABEL}>Iklan</span>
        <Creative ad={PROFFICE} />
      </aside>
    );
  }

  if (variant === "in-feed") {
    return (
      <section
        aria-label="Iklan"
        data-ad-slot={slotId}
        className={`border-b border-[#E4E4E7] dark:border-[#27272A] bg-[#F4F4F0]/60 dark:bg-[#111114] py-7 ${className}`}
      >
        <div className="mx-auto max-w-[1040px] px-4 sm:px-6">
          <span className={LABEL}>Iklan</span>
          <Creative ad={PROFFICE} />
        </div>
      </section>
    );
  }

  return (
    <section
      aria-label="Iklan"
      data-ad-slot={slotId}
      className={`border-b border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#0B0B0D] py-6 ${className}`}
    >
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <span className={LABEL}>Iklan</span>
        <Creative ad={SPARK} />
      </div>
    </section>
  );
}

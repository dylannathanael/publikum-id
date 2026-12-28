"use client";

import React, { useEffect, useState } from "react";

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
}

const SPARK: AdCreative = {
  href: "https://sparksolution.id",
  src: "/images/ads/spark-solution-leaderboard.jpg",
  alt: "Spark Solution Indonesia — Legal, HR, & Strategi Bisnis dalam Satu Retainer",
  width: 2000,
  height: 250,
};
const IMAPPI: AdCreative = {
  href: "https://imappi.id",
  src: "/images/ads/imappi-skyscraper.jpg",
  alt: "IMAPPI — Satu Wadah Gotong Royong Profesional & Pengusaha",
  width: 500,
  height: 2000,
};
const PROFFICE: AdCreative = {
  href: "https://proffice.id",
  src: "/images/ads/proffice-in-article.jpg",
  alt: "PROFFICE — Virtual Office & Serviced Office Siap Pakai untuk Bisnis Naik Kelas",
  width: 2000,
  height: 500,
};

function Creative({
  ad,
  eager,
  onBroken,
}: {
  ad: AdCreative;
  eager?: boolean;
  onBroken: () => void;
}) {
  const webpSrc = ad.src.replace(/\.jpg$/, ".webp");
  return (
    <a
      href={ad.href}
      target="_blank"
      rel="sponsored noopener noreferrer"
      className="block overflow-hidden rounded-[2px] border border-[#E4E4E7] dark:border-white/15 bg-white dark:bg-[#141418] hover:opacity-95 transition-opacity"
      style={{ aspectRatio: `${ad.width} / ${ad.height}` }}
    >
      <picture>
        <source srcSet={webpSrc} type="image/webp" />
        <img
          src={ad.src}
          alt={ad.alt}
          width={ad.width}
          height={ad.height}
          onError={onBroken}
          className="w-full h-full block object-cover dark:brightness-90 dark:contrast-105"
          loading={eager ? "eager" : "lazy"}
          decoding="async"
        />
      </picture>
    </a>
  );
}

const LABEL =
  "block mb-1.5 font-sans text-xs uppercase tracking-[0.1em] text-[#52525B] dark:text-[#A1A1AA]";

/**
 * Direct-ad placements (no internal slot IDs shown to readers).
 * - Fixed aspect ratios keep layout stable (no CLS).
 * - Skyscraper only mounts on wide viewports (>= 1540px) so no hidden 0x0 image exists at 1280px.
 * - Broken creatives auto-hide cleanly.
 */
export function EditorialAdSlot({
  variant = "leaderboard",
  slotId = "ad",
  className = "",
}: EditorialAdSlotProps) {
  const [hidden, setHidden] = useState(false);
  const [isWideRail, setIsWideRail] = useState(false);

  useEffect(() => {
    if (variant !== "skyscraper") return;
    const mq = window.matchMedia("(min-width: 1540px)");
    const update = () => setIsWideRail(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [variant]);

  if (hidden) return null;

  if (variant === "masthead") {
    return (
      <section
        aria-label="Iklan"
        data-ad-slot={slotId}
        className={`border-b border-[#E4E4E7] dark:border-[#27272A] bg-[#F4F4F0]/75 dark:bg-[#111114] ${className}`}
      >
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-3">
          <span className={LABEL}>Iklan</span>
          <Creative ad={SPARK} eager onBroken={() => setHidden(true)} />
        </div>
      </section>
    );
  }

  if (variant === "skyscraper") {
    if (!isWideRail) return null;
    return (
      <aside
        aria-label="Iklan"
        data-ad-slot={slotId}
        className={`w-[160px] shrink-0 ${className}`}
      >
        <div className="sticky top-24">
          <span className={LABEL}>Iklan</span>
          <Creative ad={IMAPPI} eager onBroken={() => setHidden(true)} />
        </div>
      </aside>
    );
  }

  if (variant === "in-article") {
    return (
      <aside aria-label="Iklan" data-ad-slot={slotId} className={`my-9 ${className}`}>
        <span className={LABEL}>Iklan</span>
        <Creative ad={PROFFICE} onBroken={() => setHidden(true)} />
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
          <Creative ad={PROFFICE} onBroken={() => setHidden(true)} />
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
        <Creative ad={PROFFICE} onBroken={() => setHidden(true)} />
      </div>
    </section>
  );
}

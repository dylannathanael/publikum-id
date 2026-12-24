"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PublikumMonogram } from "@/components/brand/PublikumLogo";
import { EditorialImage } from "@/components/media/EditorialImage";
import { isMonochromeRubric, formatShortTime } from "@/lib/utils";
import type { RubricName } from "@/lib/types";

export interface FokusItem {
  id: string;
  slug: string;
  title: string;
  rubric: RubricName;
  cover_image_url: string;
  published_at: string | null;
}

export function FokusCarousel({ items }: { items: FokusItem[] }) {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (dir: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 310, behavior: "smooth" });
  };

  return (
    <section
      aria-label="Fokus Hari Ini"
      aria-roledescription="carousel"
      className="border-b border-[#E4E4E7] dark:border-[#27272A] bg-[#F4F4F0] dark:bg-[#111114] py-10"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-display font-extrabold uppercase tracking-[0.14em] text-[#E11D2E]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E11D2E]" />
              Pilihan Redaksi
            </div>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.03em]">
              FOKUS HARI INI
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA]">
              Geser untuk lihat lainnya
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                aria-label="Geser ke berita sebelumnya"
                className="inline-flex items-center justify-center w-9 h-9 border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#0B0B0D] hover:border-[#0B0B0D] dark:hover:border-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                aria-label="Geser ke berita berikutnya"
                className="inline-flex items-center justify-center w-9 h-9 border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#0B0B0D] hover:border-[#0B0B0D] dark:hover:border-white transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div
          ref={scrollerRef}
          tabIndex={0}
          aria-label="Daftar kartu berita Fokus Hari Ini"
          className="flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2"
        >
          {items.map((art) => (
            <Link
              key={art.id}
              href={`/berita/${art.slug}`}
              className="group relative aspect-[4/5] w-[264px] sm:w-[292px] shrink-0 snap-start overflow-hidden bg-[#0B0B0D] border border-[#27272A] rounded-[2px]"
            >
              <EditorialImage
                src={art.cover_image_url}
                alt={art.title}
                className={`absolute inset-0 h-full w-full object-cover group-hover:scale-105 ${
                  isMonochromeRubric(art.rubric)
                    ? "editorial-photo-bw"
                    : "editorial-photo"
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-[#0B0B0D]/45 to-[#0B0B0D]/20" />

              <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                <span className="bg-[#E11D2E] px-2 py-0.5 font-display text-[10px] font-extrabold uppercase tracking-[0.11em] text-white">
                  {art.rubric}
                </span>
                <PublikumMonogram size={22} variant="light" />
              </div>

              <div className="absolute bottom-4 left-4 right-4">
                <time className="block font-mono text-[10px] uppercase tracking-[0.1em] text-[#D4D4D8] mb-1.5">
                  {formatShortTime(art.published_at)}
                </time>
                <h3 className="font-display text-[17px] font-extrabold leading-[1.22] tracking-[-0.02em] text-white group-hover:text-[#FCA5A5] transition-colors">
                  {art.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

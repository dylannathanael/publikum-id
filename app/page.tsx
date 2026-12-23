import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Clock } from "lucide-react";
import { PublicShell } from "@/components/layout/PublicShell";
import { PublikumMonogram } from "@/components/brand/PublikumLogo";
import { EditorialAdSlot } from "@/components/ads/EditorialAdSlot";
import { getPublishedArticles } from "@/lib/articles";
import { KAPITAL_METRICS } from "@/lib/mock-articles";
import {
  estimateReadingTime,
  formatShortTime,
  getRubricSlug,
  isMonochromeRubric,
} from "@/lib/utils";

export default async function HomePage() {
  const articles = await getPublishedArticles();

  const leadArticle =
    articles.find((a) => a.is_featured) ?? articles[0];
  const briefArticles = articles
    .filter((a) => a.id !== leadArticle?.id)
    .slice(0, 5);

  // Horizontal 4:5 Instagram-native visual strip ("FOKUS HARI INI")
  const fokusArticles = articles.slice(0, 6);

  const kronikArticles = articles.filter((a) => a.rubric === "KRONIK");
  const kapitalArticles = articles.filter((a) => a.rubric === "KAPITAL");
  const nasionalArticles = articles.filter((a) => a.rubric === "NASIONAL");
  const urbanTechArticles = articles.filter((a) => a.rubric === "URBAN & TECH");
  const opiniArticles = articles.filter((a) => a.rubric === "OPINI");

  return (
    <PublicShell>
      {/* ===================================================================== */}
      {/* 1. ABOVE-THE-FOLD HERO GRID (60% LEAD STORY / 40% THE BRIEF TERKINI) */}
      {/* ===================================================================== */}
      <section className="border-b border-[#E4E4E7] dark:border-[#27272A]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left / Center (60% -> 7 cols): Massive Photo-First Lead Story */}
            {leadArticle && (
              <div className="lg:col-span-7 py-6 lg:py-8 lg:pr-8 lg:border-r border-[#E4E4E7] dark:border-[#27272A]">
                <Link
                  href={`/berita/${leadArticle.slug}`}
                  className="group relative block w-full min-h-[440px] sm:min-h-[520px] lg:min-h-[580px] overflow-hidden bg-[#0B0B0D] rounded-[2px]"
                >
                  <img
                    src={leadArticle.cover_image_url}
                    alt={leadArticle.title}
                    className={`absolute inset-0 h-full w-full object-cover group-hover:scale-[1.02] ${
                      isMonochromeRubric(leadArticle.rubric)
                        ? "editorial-photo-bw"
                        : "editorial-photo"
                    }`}
                  />

                  {/* Subtle Obsidian bottom vignette for razor-sharp headline legibility */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-[#0B0B0D]/50 to-transparent" />

                  {/* Top Left Editorial Marker */}
                  <div className="absolute top-5 left-5 right-5 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 bg-[#E11D2E] px-2.5 py-1 font-display text-[11px] font-extrabold uppercase tracking-[0.12em] text-white">
                      {leadArticle.rubric}
                    </span>
                    <span className="bg-[#0B0B0D]/75 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[#E4E4E7]">
                      Laporan Utama
                    </span>
                  </div>

                  {/* Bottom Editorial Typography Stack */}
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 lg:p-9">
                    <h1 className="font-display text-2xl sm:text-4xl lg:text-[2.55rem] font-extrabold leading-[1.09] tracking-[-0.03em] text-white group-hover:text-[#F4F4F0] transition-colors">
                      {leadArticle.title}
                    </h1>
                    <p className="mt-3.5 max-w-2xl font-editorial italic text-base sm:text-lg leading-snug text-[#E4E4E7]">
                      {leadArticle.deck}
                    </p>
                    <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-4 border-t border-white/20 text-xs text-[#D4D4D8]">
                      <span className="font-semibold text-white">
                        {leadArticle.author.full_name}
                      </span>
                      <span>•</span>
                      <time className="font-mono">
                        {formatShortTime(leadArticle.published_at)}
                      </time>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1 font-mono">
                        <Clock className="h-3 w-3 text-[#E11D2E]" />
                        {estimateReadingTime(leadArticle.content_markdown)} mnt baca
                      </span>
                    </div>
                  </div>
                </Link>
                <p className="mt-2.5 text-[11px] text-[#52525B] dark:text-[#A1A1AA]">
                  {leadArticle.cover_image_caption}{" "}
                  <span className="font-mono text-[#0B0B0D] dark:text-[#D4D4D8]">
                    Foto: {leadArticle.cover_image_credit}
                  </span>
                </p>
              </div>
            )}

            {/* Right Rail (40% -> 5 cols): THE BRIEF • TERKINI */}
            <aside className="lg:col-span-5 py-6 lg:py-8 lg:pl-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-[#0B0B0D] dark:border-white">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#E11D2E] live-dot-pulse" />
                    <h2 className="font-display text-xs font-extrabold uppercase tracking-[0.14em]">
                      THE BRIEF • TERKINI
                    </h2>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA]">
                    15 Detik Pahami Hari Ini
                  </span>
                </div>

                <ol className="divide-y divide-[#E4E4E7] dark:divide-[#27272A]">
                  {briefArticles.map((art, index) => (
                    <li key={art.id} className="py-4 first:pt-4 last:pb-2">
                      <Link
                        href={`/berita/${art.slug}`}
                        className="group grid grid-cols-12 gap-3 items-start"
                      >
                        <span className="col-span-2 font-display text-2xl font-extrabold leading-none tracking-[-0.04em] text-[#E4E4E7] dark:text-[#27272A] group-hover:text-[#E11D2E] transition-colors">
                          0{index + 1}
                        </span>
                        <div className="col-span-10">
                          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.1em]">
                            <span className="text-[#E11D2E]">{art.rubric}</span>
                            <span className="text-[#52525B]">•</span>
                            <time className="font-mono font-normal text-[#52525B] dark:text-[#A1A1AA]">
                              {formatShortTime(art.published_at)}
                            </time>
                          </div>
                          <h3 className="mt-1 font-display text-[15.5px] font-bold leading-[1.28] tracking-[-0.02em] group-hover:text-[#E11D2E] transition-colors">
                            {art.title}
                          </h3>
                          <p className="mt-1 line-clamp-1 font-editorial italic text-[13.5px] text-[#52525B] dark:text-[#A1A1AA]">
                            {art.deck}
                          </p>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-4 pt-4 border-t border-[#E4E4E7] dark:border-[#27272A] flex items-center justify-between text-xs">
                <span className="text-[#52525B] dark:text-[#A1A1AA]">
                  Diperbarui langsung dari meja redaksi Jakarta
                </span>
                <Link
                  href="/rubrik/nasional"
                  className="inline-flex items-center gap-1 font-display font-bold uppercase tracking-[0.08em] text-[#E11D2E] hover:underline"
                >
                  Indeks
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 2. VISUAL STRIP — "FOKUS HARI INI" (4:5 VERTICAL VISUAL CARDS)       */}
      {/* ===================================================================== */}
      <section className="border-b border-[#E4E4E7] dark:border-[#27272A] bg-[#F4F4F0] dark:bg-[#111114] py-10">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2 text-[11px] font-display font-extrabold uppercase tracking-[0.14em] text-[#E11D2E]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#E11D2E]" />
                Visual Feed • 4:5 Editorial Cards
              </div>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.03em]">
                FOKUS HARI INI
              </h2>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA]">
              Geser Horizontal →
            </p>
          </div>

          <div className="flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2">
            {fokusArticles.map((art) => (
              <Link
                key={art.id}
                href={`/berita/${art.slug}`}
                className="group relative aspect-[4/5] w-[264px] sm:w-[292px] shrink-0 snap-start overflow-hidden bg-[#0B0B0D] border border-[#27272A] rounded-[2px]"
              >
                <img
                  src={art.cover_image_url}
                  alt={art.title}
                  className={`absolute inset-0 h-full w-full object-cover group-hover:scale-105 ${
                    isMonochromeRubric(art.rubric)
                      ? "editorial-photo-bw"
                      : "editorial-photo"
                  }`}
                />
                {/* Instagram Dark Vignette card framing */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-[#0B0B0D]/45 to-[#0B0B0D]/20" />

                {/* Top Bar: Rubric Badge + Standalone P Monogram */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="bg-[#E11D2E] px-2 py-0.5 font-display text-[10px] font-extrabold uppercase tracking-[0.11em] text-white">
                    {art.rubric}
                  </span>
                  <PublikumMonogram size={22} variant="light" />
                </div>

                {/* Bottom Card Typography */}
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <h3 className="font-display text-[18px] font-extrabold leading-[1.18] tracking-[-0.025em] text-white line-clamp-4">
                    {art.title}
                  </h3>
                  <div className="mt-3 pt-2.5 border-t border-white/20 flex items-center justify-between text-[10px] font-mono text-[#D4D4D8]">
                    <span className="truncate max-w-[165px]">
                      Foto: {art.cover_image_credit || "Redaksi PUBLIKUM"}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#E11D2E] shrink-0" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Tasteful Leaderboard Ad Slot (970x90) */}
      <EditorialAdSlot variant="leaderboard" slotId="HOME-TOP-01" />

      {/* ===================================================================== */}
      {/* 3. DEDICATED KRONIK SHOWCASE BAND (OBSIDIAN #0B0B0D FULL-BLEED)      */}
      {/* ===================================================================== */}
      <section className="bg-[#0B0B0D] text-white border-b border-[#27272A] py-14">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-[#27272A]">
            <div>
              <div className="flex items-center gap-2 text-[11px] font-display font-extrabold uppercase tracking-[0.15em] text-[#E11D2E]">
                <span className="h-2 w-2 rounded-full bg-[#E11D2E]" />
                FORMAT KHAS PUBLIKUM
              </div>
              <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-white">
                KRONIK
              </h2>
              <p className="mt-1.5 max-w-xl font-editorial italic text-base text-[#A1A1AA]">
                Linimasa kronologis terverifikasi yang menelusuri peristiwa dari
                titik awal hingga posisi terbaru—tanpa kehilangan konteks.
              </p>
            </div>
            <Link
              href="/rubrik/kronik"
              className="inline-flex items-center gap-2 border border-[#27272A] px-4 py-2 font-display text-xs font-bold uppercase tracking-[0.1em] text-white hover:border-[#E11D2E] hover:bg-[#E11D2E] transition-colors"
            >
              Semua Kronik
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-0 border border-[#27272A] divide-y lg:divide-y-0 lg:divide-x divide-[#27272A]">
            {kronikArticles.slice(0, 2).map((art) => {
              const events = art.timeline_events || [];
              const previewNodes =
                events.length >= 3
                  ? [
                      events[0],
                      events[Math.floor(events.length / 2)],
                      events[events.length - 1],
                    ]
                  : events;

              return (
                <article
                  key={art.id}
                  className="group p-6 sm:p-8 flex flex-col justify-between bg-[#0B0B0D] hover:bg-[#111114] transition-colors"
                >
                  <div>
                    <Link
                      href={`/berita/${art.slug}`}
                      className="block overflow-hidden aspect-[16/9] border border-[#27272A] bg-[#141418]"
                    >
                      <img
                        src={art.cover_image_url}
                        alt={art.title}
                        className="h-full w-full object-cover editorial-photo-bw group-hover:scale-[1.03]"
                      />
                    </Link>

                    <div className="mt-5 flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.08em]">
                      <span className="bg-[#E11D2E] px-2 py-0.5 font-display font-extrabold text-white">
                        KRONIK
                      </span>
                      <span className="text-[#A1A1AA]">
                        {events.length} Titik Linimasa
                      </span>
                      <span className="text-[#52525B]">•</span>
                      <span className="text-[#A1A1AA]">
                        {art.author.full_name}
                      </span>
                    </div>

                    <Link href={`/berita/${art.slug}`}>
                      <h3 className="mt-3 font-display text-2xl font-extrabold leading-[1.15] tracking-[-0.03em] text-white group-hover:text-[#E11D2E] transition-colors">
                        {art.title}
                      </h3>
                    </Link>
                    <p className="mt-2.5 font-editorial italic text-[15.5px] leading-relaxed text-[#A1A1AA]">
                      {art.deck}
                    </p>
                  </div>

                  {/* Mini Horizontal Timeline Preview */}
                  {previewNodes.length > 0 && (
                    <div className="mt-6 pt-5 border-t border-[#27272A]">
                      <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#71717A] mb-3">
                        Pratinjau Linimasa: Awal → Eskalasi → Posisi Terbaru
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 relative">
                        {previewNodes.map((node, idx) => (
                          <div
                            key={`${node.date}-${idx}`}
                            className="relative pl-3.5 sm:pl-0 sm:pt-4 border-l sm:border-l-0 sm:border-t border-[#27272A]"
                          >
                            <span
                              className={`absolute -left-[4.5px] top-1 sm:left-0 sm:-top-[4.5px] h-2 w-2 rounded-full ${
                                idx === previewNodes.length - 1
                                  ? "bg-[#E11D2E] live-dot-pulse"
                                  : "bg-[#E11D2E]"
                              }`}
                            />
                            <span className="block font-mono text-[10px] text-[#E11D2E] uppercase">
                              {node.date}
                            </span>
                            <p className="mt-1 font-display text-xs font-bold leading-snug text-[#E4E4E7] line-clamp-2">
                              {node.title}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 4. KAPITAL SECTION + CLEAN MACRO METRIC CALLOUT WIDGET               */}
      {/* ===================================================================== */}
      <section className="border-b border-[#E4E4E7] dark:border-[#27272A] py-12">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-[#0B0B0D] dark:border-white">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#E11D2E] font-semibold">
                Rubrik 02 • Ekonomi &amp; Finansial
              </span>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.03em]">
                KAPITAL
              </h2>
            </div>
            <Link
              href="/rubrik/kapital"
              className="inline-flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-[0.09em] hover:text-[#E11D2E] transition-colors"
            >
              Lihat Semua Kapital
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Subtle Clean Data / Metric Callout Strip */}
          <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 border border-[#E4E4E7] dark:border-[#27272A] bg-[#F4F4F0] dark:bg-[#141418] divide-y sm:divide-y-0 divide-x divide-[#E4E4E7] dark:divide-[#27272A]">
            {KAPITAL_METRICS.map((metric) => (
              <div key={metric.label} className="px-4 py-3.5 flex items-baseline justify-between gap-2">
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-[#52525B] dark:text-[#A1A1AA]">
                    {metric.label}
                  </span>
                  <span className="mt-0.5 block font-display text-lg font-extrabold tracking-[-0.02em]">
                    {metric.value}
                  </span>
                </div>
                <span className="font-mono text-[11px] font-semibold text-[#E11D2E]">
                  {metric.change}
                </span>
              </div>
            ))}
          </div>

          {/* Kapital Editorial Grid */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            {kapitalArticles.slice(0, 2).map((art) => (
              <article key={art.id} className="group flex flex-col">
                <Link
                  href={`/berita/${art.slug}`}
                  className="block aspect-[16/10] overflow-hidden bg-[#F4F4F0] dark:bg-[#141418] border border-[#E4E4E7] dark:border-[#27272A]"
                >
                  <img
                    src={art.cover_image_url}
                    alt={art.title}
                    className="h-full w-full object-cover editorial-photo group-hover:scale-[1.03]"
                  />
                </Link>
                <div className="mt-4 flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA]">
                  <span className="font-display font-bold text-[#E11D2E]">
                    {art.rubric}
                  </span>
                  <span>•</span>
                  <span>{formatShortTime(art.published_at)}</span>
                  <span>•</span>
                  <span>{estimateReadingTime(art.content_markdown)} mnt</span>
                </div>
                <Link href={`/berita/${art.slug}`}>
                  <h3 className="mt-2 font-display text-xl sm:text-2xl font-extrabold leading-[1.18] tracking-[-0.025em] group-hover:text-[#E11D2E] transition-colors">
                    {art.title}
                  </h3>
                </Link>
                <p className="mt-2 font-editorial italic text-[15.5px] leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                  {art.deck}
                </p>
                <p className="mt-3 text-xs font-medium text-[#52525B] dark:text-[#A1A1AA]">
                  Oleh <span className="text-ink font-semibold">{art.author.full_name}</span>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Tasteful In-Feed Ad Slot (728x90) */}
      <EditorialAdSlot variant="in-feed" slotId="HOME-MID-02" />

      {/* ===================================================================== */}
      {/* 5. NASIONAL & URBAN & TECH — DUAL ARCHITECTURAL COLUMNS              */}
      {/* ===================================================================== */}
      <section className="border-b border-[#E4E4E7] dark:border-[#27272A] py-12">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-0">
            {/* NASIONAL Column */}
            <div className="lg:col-span-6 lg:pr-9 lg:border-r border-[#E4E4E7] dark:border-[#27272A]">
              <div className="flex items-end justify-between pb-4 border-b border-[#0B0B0D] dark:border-white">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#E11D2E] font-semibold">
                    Rubrik 01
                  </span>
                  <h2 className="font-display text-2xl font-extrabold tracking-[-0.03em]">
                    NASIONAL
                  </h2>
                </div>
                <Link
                  href="/rubrik/nasional"
                  className="font-display text-xs font-bold uppercase tracking-[0.08em] hover:text-[#E11D2E]"
                >
                  Semua →
                </Link>
              </div>

              <div className="mt-6 divide-y divide-[#E4E4E7] dark:divide-[#27272A]">
                {nasionalArticles.slice(0, 2).map((art, idx) => (
                  <article
                    key={art.id}
                    className={`group ${idx === 0 ? "pb-6" : "pt-6"}`}
                  >
                    <Link
                      href={`/berita/${art.slug}`}
                      className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start"
                    >
                      <div className="sm:col-span-5 aspect-[4/3] overflow-hidden border border-[#E4E4E7] dark:border-[#27272A] bg-[#F4F4F0] dark:bg-[#141418]">
                        <img
                          src={art.cover_image_url}
                          alt={art.title}
                          className="h-full w-full object-cover editorial-photo group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="sm:col-span-7">
                        <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA]">
                          {formatShortTime(art.published_at)} •{" "}
                          {art.author.full_name}
                        </span>
                        <h3 className="mt-1.5 font-display text-lg font-extrabold leading-[1.2] tracking-[-0.025em] group-hover:text-[#E11D2E] transition-colors">
                          {art.title}
                        </h3>
                        <p className="mt-2 line-clamp-2 font-editorial italic text-sm text-[#52525B] dark:text-[#A1A1AA]">
                          {art.deck}
                        </p>
                      </div>
                    </Link>
                  </article>
                ))}
              </div>
            </div>

            {/* URBAN & TECH Column */}
            <div className="lg:col-span-6 lg:pl-9">
              <div className="flex items-end justify-between pb-4 border-b border-[#0B0B0D] dark:border-white">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#E11D2E] font-semibold">
                    Rubrik 04
                  </span>
                  <h2 className="font-display text-2xl font-extrabold tracking-[-0.03em]">
                    URBAN &amp; TECH
                  </h2>
                </div>
                <Link
                  href="/rubrik/urban-tech"
                  className="font-display text-xs font-bold uppercase tracking-[0.08em] hover:text-[#E11D2E]"
                >
                  Semua →
                </Link>
              </div>

              <div className="mt-6 divide-y divide-[#E4E4E7] dark:divide-[#27272A]">
                {urbanTechArticles.slice(0, 2).map((art, idx) => (
                  <article
                    key={art.id}
                    className={`group ${idx === 0 ? "pb-6" : "pt-6"}`}
                  >
                    <Link
                      href={`/berita/${art.slug}`}
                      className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start"
                    >
                      <div className="sm:col-span-5 aspect-[4/3] overflow-hidden border border-[#E4E4E7] dark:border-[#27272A] bg-[#F4F4F0] dark:bg-[#141418]">
                        <img
                          src={art.cover_image_url}
                          alt={art.title}
                          className="h-full w-full object-cover editorial-photo group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="sm:col-span-7">
                        <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA]">
                          {formatShortTime(art.published_at)} •{" "}
                          {art.author.full_name}
                        </span>
                        <h3 className="mt-1.5 font-display text-lg font-extrabold leading-[1.2] tracking-[-0.025em] group-hover:text-[#E11D2E] transition-colors">
                          {art.title}
                        </h3>
                        <p className="mt-2 line-clamp-2 font-editorial italic text-sm text-[#52525B] dark:text-[#A1A1AA]">
                          {art.deck}
                        </p>
                      </div>
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 6. OPINI SECTION — NEWSREADER ITALIC + RED EDITORIAL QUOTE MARKS      */}
      {/* ===================================================================== */}
      <section className="bg-[#F4F4F0] dark:bg-[#111114] py-14">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-[#0B0B0D] dark:border-white">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#E11D2E] font-semibold">
                Rubrik 05 • Esai &amp; Gagasan
              </span>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.03em]">
                OPINI
              </h2>
            </div>
            <Link
              href="/rubrik/opini"
              className="inline-flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-[0.09em] hover:text-[#E11D2E] transition-colors"
            >
              Arsip Opini
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#0B0B0D] divide-y md:divide-y-0 md:divide-x divide-[#E4E4E7] dark:divide-[#27272A]">
            {opiniArticles.slice(0, 2).map((art) => (
              <article
                key={art.id}
                className="group p-7 sm:p-9 flex flex-col justify-between"
              >
                <div>
                  <span
                    aria-hidden="true"
                    className="block font-editorial text-6xl leading-[0.65] text-[#E11D2E] select-none"
                  >
                    &ldquo;
                  </span>
                  <Link href={`/berita/${art.slug}`}>
                    <h3 className="mt-3 font-editorial italic text-2xl sm:text-[1.75rem] font-medium leading-[1.24] tracking-[-0.01em] group-hover:text-[#E11D2E] transition-colors">
                      {art.title}
                    </h3>
                  </Link>
                  <p className="mt-3.5 text-[15px] leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                    {art.deck}
                  </p>
                </div>

                <div className="mt-7 pt-5 border-t border-[#E4E4E7] dark:border-[#27272A] flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    {art.author.avatar_url && (
                      <img
                        src={art.author.avatar_url}
                        alt={art.author.full_name}
                        className="h-11 w-11 shrink-0 object-cover editorial-photo-bw border border-[#E4E4E7] dark:border-[#27272A]"
                      />
                    )}
                    <div className="min-w-0">
                      <p className="font-display text-sm font-bold truncate">
                        {art.author.full_name}
                      </p>
                      <p className="text-xs text-[#52525B] dark:text-[#A1A1AA] line-clamp-1">
                        {art.author.bio}
                      </p>
                    </div>
                  </div>
                  <Link
                    href={`/rubrik/${getRubricSlug(art.rubric)}`}
                    className="shrink-0 font-mono text-[10px] uppercase tracking-[0.1em] text-[#E11D2E]"
                  >
                    ESAI
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PublicShell>
  );
}

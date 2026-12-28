"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Clock } from "lucide-react";
import { fetchLiveArticleBySlug } from "@/lib/live-articles";
import type { Article } from "@/lib/types";
import {
  estimateReadingTime,
  formatArticleDate,
  getRubricSlug,
  isMonochromeRubric,
} from "@/lib/utils";
import { ReadingProgressBar } from "./ReadingProgressBar";
import { ArticleShareBar, SmartBrevityBox } from "./ArticleInteractions";
import { KronikTimeline } from "./KronikTimeline";
import { MarkdownRenderer } from "./MarkdownRenderer";
import { EditorialAdSlot } from "@/components/ads/EditorialAdSlot";

/**
 * Renders newly-published Supabase articles instantaneously even before
 * the next static Cloudflare Pages rebuild completes (zero 404s, Rp0 hosting).
 */
export function LiveArticleFallback({
  children,
}: {
  children: React.ReactNode;
}) {
  const [slug, setSlug] = useState<string | null>(null);
  const [article, setArticle] = useState<Article | null>(null);
  const [state, setState] = useState<"checking" | "found" | "missing">("checking");

  useEffect(() => {
    const m = window.location.pathname.match(/^\/berita\/([^/]+)\/?$/);
    if (!m) {
      setState("missing");
      return;
    }
    const candidate = decodeURIComponent(m[1]);
    setSlug(candidate);

    let active = true;
    fetchLiveArticleBySlug(candidate).then((art) => {
      if (!active) return;
      if (art) {
        setArticle(art);
        setState("found");
        document.title = `${art.title} | PUBLIKUM`;
      } else {
        setState("missing");
      }
    });
    return () => {
      active = false;
    };
  }, []);

  if (state === "missing") return <>{children}</>;

  if (state === "checking" || !article) {
    return (
      <div className="mx-auto max-w-[760px] px-4 py-20">
        <div className="animate-pulse space-y-4">
          <div className="h-4 w-28 bg-[#E4E4E7] dark:bg-[#27272A]" />
          <div className="h-10 w-full bg-[#E4E4E7] dark:bg-[#27272A]" />
          <div className="h-6 w-3/4 bg-[#E4E4E7] dark:bg-[#27272A]" />
          <div className="mt-6 aspect-[16/9] w-full bg-[#F4F4F0] dark:bg-[#141418]" />
          <p className="pt-4 font-mono text-xs text-[#52525B] dark:text-[#A1A1AA]">
            Memuat berita terbaru dari server redaksi{slug ? `: ${slug}` : ""}...
          </p>
        </div>
      </div>
    );
  }

  const readingMinutes = estimateReadingTime(article.content_markdown);
  const isMono = isMonochromeRubric(article.rubric);
  const authorDisplay =
    article.author.full_name === "Redaksi PUBLIKUM"
      ? "Tim Redaksi PUBLIKUM"
      : article.author.full_name;

  return (
    <>
      <ReadingProgressBar />
      <article className="pb-16">
        <div className="border-b border-[#E4E4E7] dark:border-[#27272A]">
          <div className="mx-auto max-w-[1100px] px-4 sm:px-6 py-3.5 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2 font-mono uppercase tracking-[0.06em]">
              <Link
                href="/"
                className="inline-flex items-center gap-1 text-[#52525B] dark:text-[#A1A1AA] hover:text-[#0B0B0D] dark:hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Beranda
              </Link>
              <span className="text-[#E4E4E7] dark:text-[#27272A]">/</span>
              <Link
                href={`/rubrik/${getRubricSlug(article.rubric)}`}
                className="text-[#E11D2E] font-bold hover:underline"
              >
                {article.rubric}
              </Link>
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#52525B] dark:text-[#A1A1AA]">
              <Clock className="h-3.5 w-3.5" />
              {readingMinutes} mnt baca
            </span>
          </div>
        </div>

        <header className="mx-auto max-w-[820px] px-4 sm:px-6 pt-10">
          <div className="flex items-center gap-2 mb-4">
            <span className="bg-[#E11D2E] px-2.5 py-1 font-sans text-xs font-extrabold uppercase tracking-[0.1em] text-white">
              {article.rubric}
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.06em] text-emerald-600 dark:text-emerald-400 font-semibold">
              • Live
            </span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold leading-[1.12] tracking-[-0.02em]">
            {article.title}
          </h1>
          <p className="mt-5 font-editorial italic text-xl leading-[1.45] text-[#52525B] dark:text-[#A1A1AA]">
            {article.deck}
          </p>

          <div className="mt-8 py-5 border-y border-[#E4E4E7] dark:border-[#27272A] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <p className="font-sans text-sm font-bold leading-tight">
                {authorDisplay}
              </p>
              <time
                dateTime={article.published_at ?? article.created_at}
                className="mt-1 block font-mono text-xs text-[#52525B] dark:text-[#A1A1AA]"
              >
                Terbit {formatArticleDate(article.published_at)}
              </time>
            </div>
            <ArticleShareBar title={article.title} slug={article.slug} />
          </div>
        </header>

        {article.cover_image_url && (
          <figure className="mx-auto max-w-[1100px] px-4 sm:px-6 mt-8">
            <div className="overflow-hidden border border-[#E4E4E7] dark:border-[#27272A] bg-[#F4F4F0] dark:bg-[#141418] aspect-[16/9]">
              <img
                src={article.cover_image_url}
                alt={article.cover_image_caption || article.title}
                className={`h-full w-full object-cover ${
                  isMono ? "editorial-photo-bw" : "editorial-photo"
                }`}
              />
            </div>
            <figcaption className="mt-3 pb-4 border-b border-[#E4E4E7] dark:border-[#27272A] flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 text-xs text-[#52525B] dark:text-[#A1A1AA]">
              <span>{article.cover_image_caption}</span>
              <span className="shrink-0 font-mono font-medium text-[#0B0B0D] dark:text-[#E4E4E7]">
                {article.cover_image_credit}
              </span>
            </figcaption>
          </figure>
        )}

        <div className="mx-auto max-w-[720px] px-4 sm:px-6 mt-6">
          <SmartBrevityBox points={article.summary_points} />
          {article.rubric === "KRONIK" && (
            <KronikTimeline events={article.timeline_events} />
          )}
          <div className="max-w-[68ch]">
            <MarkdownRenderer content={article.content_markdown} relatedInline={null} />
          </div>
          <EditorialAdSlot variant="in-article" slotId="ARTICLE-BODY-01" />

          {article.sources && article.sources.length > 0 && (
            <section className="mt-10 border border-[#E4E4E7] dark:border-[#27272A] bg-[#F4F4F0]/60 dark:bg-[#111114] p-5">
              <h2 className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#E11D2E] mb-3">
                Sumber &amp; Referensi
              </h2>
              <ul className="space-y-2 text-sm">
                {article.sources.map((src) => (
                  <li key={src.url} className="flex items-start gap-2">
                    <span className="text-[#E11D2E] font-bold">•</span>
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0B0B0D] dark:text-[#F8F8F6] underline decoration-[#E4E4E7] dark:decoration-[#27272A] hover:decoration-[#E11D2E] underline-offset-4"
                    >
                      {src.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </article>
    </>
  );
}

"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { Article, RubricMeta } from "@/lib/types";
import {
  estimateReadingTime,
  formatArticleDate,
  isMonochromeRubric,
} from "@/lib/utils";

interface RubricArchiveViewProps {
  rubric: RubricMeta;
  articles: Article[];
}

export function RubricArchiveView({
  rubric,
  articles,
}: RubricArchiveViewProps) {
  const [selectedTag, setSelectedTag] = useState<string>("SEMUA");

  const allTags = useMemo(() => {
    const tagSet = new Set<string>();
    articles.forEach((a) => a.tags.forEach((t) => tagSet.add(t)));
    return Array.from(tagSet);
  }, [articles]);

  const filtered = useMemo(() => {
    if (selectedTag === "SEMUA") return articles;
    return articles.filter((a) => a.tags.includes(selectedTag));
  }, [articles, selectedTag]);

  const lead = filtered[0];
  const rest = filtered.slice(1);
  const isMono = isMonochromeRubric(rubric.name);

  return (
    <div>
      {/* Rubric Editorial Masthead */}
      <section
        className={`border-b border-[#E4E4E7] dark:border-[#27272A] ${
          rubric.name === "KRONIK"
            ? "bg-[#0B0B0D] text-white"
            : "bg-[#F4F4F0] dark:bg-[#141418]"
        }`}
      >
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-[11px] font-display font-extrabold uppercase tracking-[0.14em] text-[#E11D2E]">
                <span className="h-2 w-2 rounded-full bg-[#E11D2E]" />
                ARSIP RUBRIK PUBLIKUM
              </div>
              <h1 className="mt-2 font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.03em]">
                {rubric.name}
              </h1>
              <p
                className={`mt-2.5 max-w-2xl font-editorial italic text-lg ${
                  rubric.name === "KRONIK"
                    ? "text-[#A1A1AA]"
                    : "text-[#52525B] dark:text-[#A1A1AA]"
                }`}
              >
                {rubric.description}
              </p>
            </div>
            <div className="font-mono text-xs uppercase tracking-[0.1em] border border-current/20 px-3.5 py-2">
              {filtered.length} Laporan Terbit
            </div>
          </div>

          {/* Interactive Tag Filter Bar */}
          {allTags.length > 0 && (
            <div className="mt-7 flex flex-wrap items-center gap-2 pt-5 border-t border-current/15">
              <button
                type="button"
                onClick={() => setSelectedTag("SEMUA")}
                className={`px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors ${
                  selectedTag === "SEMUA"
                    ? "bg-[#E11D2E] text-white"
                    : "border border-current/20 hover:border-[#E11D2E]"
                }`}
              >
                Semua Topik
              </button>
              {allTags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSelectedTag(tag)}
                  className={`px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors ${
                    selectedTag === tag
                      ? "bg-[#E11D2E] text-white"
                      : "border border-current/20 hover:border-[#E11D2E]"
                  }`}
                >
                  #{tag}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Archive Content */}
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-10">
        {filtered.length === 0 ? (
          <div className="border border-[#E4E4E7] dark:border-[#27272A] py-16 text-center">
            <p className="font-display text-lg font-bold">
              Belum ada artikel terbit di rubrik ini.
            </p>
          </div>
        ) : (
          <>
            {/* Featured Rubric Lead Story */}
            {lead && (
              <article className="group grid grid-cols-1 lg:grid-cols-12 gap-8 pb-10 border-b border-[#E4E4E7] dark:border-[#27272A]">
                <Link
                  href={`/berita/${lead.slug}`}
                  className="lg:col-span-7 aspect-[16/10] overflow-hidden border border-[#E4E4E7] dark:border-[#27272A] bg-[#F4F4F0] dark:bg-[#141418]"
                >
                  <img
                    src={lead.cover_image_url}
                    alt={lead.title}
                    className={`h-full w-full object-cover group-hover:scale-[1.02] ${
                      isMono ? "editorial-photo-bw" : "editorial-photo"
                    }`}
                  />
                </Link>
                <div className="lg:col-span-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.08em]">
                      <span className="bg-[#E11D2E] px-2 py-0.5 font-display font-extrabold text-white">
                        Pilihan {rubric.name}
                      </span>
                      <span className="text-[#52525B] dark:text-[#A1A1AA]">
                        {estimateReadingTime(lead.content_markdown)} mnt baca
                      </span>
                    </div>
                    <Link href={`/berita/${lead.slug}`}>
                      <h2 className="mt-4 font-display text-2xl sm:text-3xl font-extrabold leading-[1.12] tracking-[-0.03em] group-hover:text-[#E11D2E] transition-colors">
                        {lead.title}
                      </h2>
                    </Link>
                    <p className="mt-3.5 font-editorial italic text-base sm:text-lg leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                      {lead.deck}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#E4E4E7] dark:border-[#27272A] flex items-center justify-between text-xs">
                    <div>
                      <p className="font-display font-bold">
                        {lead.author.full_name}
                      </p>
                      <time className="font-mono text-[#52525B] dark:text-[#A1A1AA]">
                        {formatArticleDate(lead.published_at)}
                      </time>
                    </div>
                    <Link
                      href={`/berita/${lead.slug}`}
                      className="inline-flex items-center gap-1 font-display font-bold uppercase tracking-[0.08em] text-[#E11D2E]"
                    >
                      Baca
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            )}

            {/* Remaining Rubric Grid */}
            {rest.length > 0 && (
              <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {rest.map((art) => (
                  <article
                    key={art.id}
                    className="group flex flex-col justify-between pb-6 border-b border-[#E4E4E7] dark:border-[#27272A]"
                  >
                    <div>
                      <Link
                        href={`/berita/${art.slug}`}
                        className="block aspect-[16/10] overflow-hidden border border-[#E4E4E7] dark:border-[#27272A] bg-[#F4F4F0] dark:bg-[#141418]"
                      >
                        <img
                          src={art.cover_image_url}
                          alt={art.title}
                          className={`h-full w-full object-cover group-hover:scale-[1.03] ${
                            isMono ? "editorial-photo-bw" : "editorial-photo"
                          }`}
                        />
                      </Link>
                      <div className="mt-4 flex items-center gap-2 text-[11px] font-mono text-[#52525B] dark:text-[#A1A1AA]">
                        <Clock className="h-3 w-3 text-[#E11D2E]" />
                        <span>{estimateReadingTime(art.content_markdown)} mnt</span>
                        <span>•</span>
                        <span>{art.author.full_name}</span>
                      </div>
                      <Link href={`/berita/${art.slug}`}>
                        <h3 className="mt-2 font-display text-xl font-extrabold leading-[1.2] tracking-[-0.025em] group-hover:text-[#E11D2E] transition-colors">
                          {art.title}
                        </h3>
                      </Link>
                      <p className="mt-2 font-editorial italic text-[15px] leading-relaxed text-[#52525B] dark:text-[#A1A1AA] line-clamp-3">
                        {art.deck}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

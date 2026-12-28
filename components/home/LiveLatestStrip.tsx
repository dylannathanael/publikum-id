"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { fetchLivePublishedArticles } from "@/lib/live-articles";
import type { Article } from "@/lib/types";
import { formatShortTime } from "@/lib/utils";

/**
 * Checks Supabase directly in the browser on mount.
 * Whenever a human journalist or AI agent publishes a story newer than the
 * last static build, this sharp-editorial strip displays it IMMEDIATELY at the top.
 */
export function LiveLatestStrip({ knownSlugs }: { knownSlugs: string[] }) {
  const [fresh, setFresh] = useState<Article[]>([]);

  useEffect(() => {
    const known = new Set(knownSlugs);
    let active = true;
    fetchLivePublishedArticles().then((rows) => {
      if (!active) return;
      const newcomers = rows.filter((r) => !known.has(r.slug)).slice(0, 6);
      setFresh(newcomers);
    });
    return () => {
      active = false;
    };
  }, [knownSlugs]);

  if (fresh.length === 0) return null;

  return (
    <section
      aria-label="Berita Baru Masuk"
      className="border-b border-[#E4E4E7] dark:border-[#27272A] bg-[#F4F4F0] dark:bg-[#111114] py-6"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.1em] text-[#E11D2E]">
            <span className="h-2 w-2 rounded-full bg-[#E11D2E] live-dot-pulse" />
            Baru Masuk dari Meja Redaksi ({fresh.length})
          </div>
          <span className="font-mono text-xs text-[#52525B] dark:text-[#A1A1AA]">
            Otomatis Tersinkronisasi
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {fresh.map((art) => (
            <Link
              key={art.id}
              href={`/berita/${art.slug}/`}
              className="group border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#0B0B0D] p-4 rounded-[2px] flex flex-col justify-between hover:border-[#E11D2E] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-mono mb-2">
                  <span className="font-bold uppercase tracking-[0.08em] text-[#E11D2E]">
                    {art.rubric}
                  </span>
                  <time className="text-[#52525B] dark:text-[#A1A1AA]">
                    {formatShortTime(art.published_at)}
                  </time>
                </div>
                <h3 className="font-serif text-lg font-semibold leading-snug group-hover:text-[#E11D2E] transition-colors">
                  {art.title}
                </h3>
              </div>
              <div className="mt-3 pt-2 border-t border-[#E4E4E7] dark:border-[#27272A] flex items-center justify-between text-xs text-[#52525B] dark:text-[#A1A1AA]">
                <span className="truncate">{art.author.full_name}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#E11D2E] shrink-0" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

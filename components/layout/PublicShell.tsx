import React from "react";
import { getPublishedArticles } from "@/lib/articles";
import type { ArticleSummary } from "@/lib/types";
import { EditorialAdSlot } from "@/components/ads/EditorialAdSlot";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

export async function PublicShell({ children }: { children: React.ReactNode }) {
  const articles = await getPublishedArticles();
  // Pass only slim summaries into the client header/search to minimize HTML/RSC payload
  const summaries: ArticleSummary[] = articles.map((a) => ({
    id: a.id,
    slug: a.slug,
    title: a.title,
    deck: a.deck,
    rubric: a.rubric,
    tags: a.tags,
    author_name: a.author.full_name,
    published_at: a.published_at,
    is_breaking: a.is_breaking,
    is_featured: a.is_featured,
  }));

  // Use a breaking article that is distinct from the lead featured story so the bar isn't a duplicate
  const leadId = (articles.find((a) => a.is_featured) ?? articles[0])?.id;
  const breakingSummary =
    summaries.find((a) => a.is_breaking && a.id !== leadId) ??
    summaries.find((a) => a.id !== leadId) ??
    null;

  return (
    <div className="min-h-screen flex flex-col bg-surface text-ink">
      <SiteHeader articles={summaries} breakingArticle={breakingSummary} />

      {/* 1. Masthead Ad Banner right below PUBLIKUM navbar on EVERY page */}
      <EditorialAdSlot variant="masthead" slotId="GLOBAL-MASTHEAD-01" />

      {/* 2. Main Editorial Canvas flanked by Sticky Left & Right Vertical Skyscraper Ad Rails on wide screens */}
      <div className="flex-1 flex justify-center">
        {/* Left Vertical Skyscraper Rail (visible on wide desktop >= 1540px) */}
        <div className="hidden min-[1540px]:flex justify-end py-6 pl-4 pr-3">
          <EditorialAdSlot variant="skyscraper" slotId="RAIL-LEFT-160" />
        </div>

        {/* Center Editorial Content */}
        <main id="konten-utama" className="flex-1 min-w-0">
          {children}
        </main>

        {/* Right Vertical Skyscraper Rail (visible on wide desktop >= 1540px) */}
        <div className="hidden min-[1540px]:flex justify-start py-6 pl-3 pr-4">
          <EditorialAdSlot variant="skyscraper" slotId="RAIL-RIGHT-160" />
        </div>
      </div>

      {/* 3. Global Pre-Footer Leaderboard Ad on EVERY page */}
      <EditorialAdSlot variant="leaderboard" slotId="GLOBAL-FOOTER-01" />

      <SiteFooter />
    </div>
  );
}

import React from "react";
import { getPublishedArticles } from "@/lib/articles";
import { EditorialAdSlot } from "@/components/ads/EditorialAdSlot";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

export async function PublicShell({ children }: { children: React.ReactNode }) {
  const articles = await getPublishedArticles();
  const breakingArticle =
    articles.find((a) => a.is_breaking) ?? articles[0] ?? null;

  return (
    <div className="min-h-screen flex flex-col bg-surface text-ink">
      <SiteHeader articles={articles} breakingArticle={breakingArticle} />

      {/* 1. Aesthetic Full-Width Masthead Ad Banner right below PUBLIKUM navbar on EVERY page */}
      <EditorialAdSlot variant="masthead" slotId="GLOBAL-MASTHEAD-01" />

      {/* 2. Main Editorial Canvas flanked by Sticky Left & Right Vertical Skyscraper Ad Rails on wide screens */}
      <div className="flex-1 flex justify-center">
        {/* Left Vertical Skyscraper Rail (visible on wide desktop >= 1540px) */}
        <div className="hidden min-[1540px]:flex justify-end py-6 pl-4 pr-3">
          <EditorialAdSlot variant="skyscraper" slotId="RAIL-LEFT-160" />
        </div>

        {/* Center Editorial Content */}
        <main className="flex-1 min-w-0">{children}</main>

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

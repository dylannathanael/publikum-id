import React from "react";
import { getPublishedArticles } from "@/lib/articles";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

export async function PublicShell({ children }: { children: React.ReactNode }) {
  const articles = await getPublishedArticles();
  const breakingArticle =
    articles.find((a) => a.is_breaking) ?? articles[0] ?? null;

  return (
    <div className="min-h-screen flex flex-col bg-surface text-ink">
      <SiteHeader articles={articles} breakingArticle={breakingArticle} />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}

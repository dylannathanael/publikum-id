import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CmsShell } from "@/components/cms/CmsShell";
import { ArticleEditorClient } from "@/components/cms/ArticleEditorClient";
import {
  getCmsArticleById,
  getCmsArticles,
  getCmsProfiles,
} from "@/lib/articles";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const metadata: Metadata = {
  title: "Sunting Berita — Redaksi PUBLIKUM",
};

export async function generateStaticParams() {
  const articles = await getCmsArticles();
  return articles.map((a) => ({ id: a.id }));
}

interface EditPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditBeritaPage({ params }: EditPageProps) {
  const [{ id }, profiles] = await Promise.all([params, getCmsProfiles()]);
  const article = await getCmsArticleById(id);
  if (!article) {
    notFound();
  }

  const defaultProfile = profiles[0];

  return (
    <CmsShell profile={defaultProfile} isDemoMode={!isSupabaseConfigured()}>
      <ArticleEditorClient
        initialArticle={article}
        currentUser={defaultProfile}
      />
    </CmsShell>
  );
}

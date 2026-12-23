import React from "react";
import type { Metadata } from "next";
import { CmsShell } from "@/components/cms/CmsShell";
import { ArticleEditorClient } from "@/components/cms/ArticleEditorClient";
import { getCmsProfiles } from "@/lib/articles";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const metadata: Metadata = {
  title: "Tulis Berita Baru — Redaksi PUBLIKUM",
};

export default async function TulisBeritaPage() {
  const profiles = await getCmsProfiles();
  const defaultProfile = profiles[0];

  return (
    <CmsShell profile={defaultProfile} isDemoMode={!isSupabaseConfigured()}>
      <ArticleEditorClient currentUser={defaultProfile} />
    </CmsShell>
  );
}

import React from "react";
import type { Metadata } from "next";
import { CmsShell } from "@/components/cms/CmsShell";
import { DashboardClient } from "@/components/cms/DashboardClient";
import { getCmsArticles, getCmsProfiles } from "@/lib/articles";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const metadata: Metadata = {
  title: "Meja Redaksi — CMS PUBLIKUM",
};

export default async function RedaksiDashboardPage() {
  const [articles, profiles] = await Promise.all([
    getCmsArticles(),
    getCmsProfiles(),
  ]);
  const defaultProfile = profiles[0];

  return (
    <CmsShell profile={defaultProfile} isDemoMode={!isSupabaseConfigured()}>
      <DashboardClient
        initialArticles={articles}
        currentUser={defaultProfile}
      />
    </CmsShell>
  );
}

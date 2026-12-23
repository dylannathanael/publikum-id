import React from "react";
import type { Metadata } from "next";
import { CmsShell } from "@/components/cms/CmsShell";
import { TeamManagementClient } from "@/components/cms/TeamManagementClient";
import { getCmsProfiles } from "@/lib/articles";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const metadata: Metadata = {
  title: "Tim Redaksi — PUBLIKUM CMS",
};

export default async function TeamManagementPage() {
  const profiles = await getCmsProfiles();
  const defaultProfile = profiles[0];

  return (
    <CmsShell profile={defaultProfile} isDemoMode={!isSupabaseConfigured()}>
      <TeamManagementClient
        initialProfiles={profiles}
        currentUser={defaultProfile}
      />
    </CmsShell>
  );
}

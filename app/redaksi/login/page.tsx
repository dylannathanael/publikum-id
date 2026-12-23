import React, { Suspense } from "react";
import type { Metadata } from "next";
import { LoginClient } from "@/components/cms/LoginClient";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const metadata: Metadata = {
  title: "Masuk Portal Redaksi",
};

export default function RedaksiLoginPage() {
  const supabaseReady = isSupabaseConfigured();

  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#0B0B0D] text-white font-mono text-xs">
          Memuat Portal Redaksi...
        </div>
      }
    >
      <LoginClient supabaseReady={supabaseReady} />
    </Suspense>
  );
}

"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Lock } from "lucide-react";
import { PublikumLockup } from "@/components/brand/PublikumLogo";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { REDAKSI_LOCAL_SESSION_KEY } from "./CmsShell";

interface LoginClientProps {
  supabaseReady: boolean;
}

// Built-in fallback redaksi credentials used only before Supabase Auth env vars are connected
const FALLBACK_ACCOUNTS: Record<string, { password: string; role: "pemred" | "editor" | "wartawan"; name: string }> = {
  "redaksi@publikum.id": {
    password: "Publikum#2026",
    role: "pemred",
    name: "Redaksi PUBLIKUM",
  },
};

export function LoginClient({ supabaseReady }: LoginClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTarget = searchParams.get("redirect") || "/redaksi/";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const normalizedEmail = email.trim().toLowerCase();

    try {
      // 1. Live Supabase Auth when configured
      if (supabaseReady) {
        const supabase = createSupabaseBrowserClient();
        if (supabase) {
          const { error: authError } = await supabase.auth.signInWithPassword({
            email: normalizedEmail,
            password,
          });

          if (authError) {
            setError("ID atau kata sandi redaksi tidak valid.");
            setLoading(false);
            return;
          }

          window.localStorage.setItem(REDAKSI_LOCAL_SESSION_KEY, "authenticated");
          router.replace(redirectTarget);
          return;
        }
      }

      // 2. Fallback credential check (before Supabase Auth is connected)
      const matched = FALLBACK_ACCOUNTS[normalizedEmail];
      if (!matched || matched.password !== password) {
        setError("ID atau kata sandi redaksi salah. Hubungi admin redaksi untuk akses.");
        setLoading(false);
        return;
      }

      window.localStorage.setItem(REDAKSI_LOCAL_SESSION_KEY, matched.role);
      router.replace(redirectTarget);
    } catch {
      setError("Gagal memverifikasi akses. Silakan coba lagi.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-white dark:bg-[#0B0B0D] text-[#0B0B0D] dark:text-[#F8F8F6]">
      {/* Left Architectural Obsidian Panel */}
      <div className="lg:col-span-5 bg-[#0B0B0D] text-white p-8 sm:p-12 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#27272A]">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[#A1A1AA] hover:text-white transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Kembali ke Publik
          </Link>

          <div className="mt-12">
            <PublikumLockup monogramSize={34} variant="light" />
            <div className="mt-6 h-[2px] w-14 bg-[#E11D2E]" />
            <h1 className="mt-6 font-display text-3xl sm:text-4xl font-extrabold leading-[1.1] tracking-[-0.03em]">
              Sistem Manajemen Berita &amp; Ruang Redaksi
            </h1>
            <p className="mt-4 font-editorial italic text-lg text-[#A1A1AA] leading-relaxed">
              Akses terbatas khusus tim redaksi PUBLIKUM. Setiap jurnalis dan
              editor menggunakan akun pribadi yang diterbitkan oleh pengelola
              redaksi.
            </p>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#27272A] space-y-2 text-xs text-[#A1A1AA]">
          <p className="font-mono uppercase tracking-[0.08em] text-white">
            Keamanan &amp; Standar Editorial
          </p>
          <p>• Akses publik ditutup; wajib masuk menggunakan ID &amp; kata sandi resmi.</p>
          <p>• Setiap publikasi wajib menyertakan atribusi Kredit Foto terverifikasi.</p>
        </div>
      </div>

      {/* Right Clean ID & Password Form */}
      <div className="lg:col-span-7 p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
        <div className="mx-auto w-full max-w-md">
          <div className="flex items-center justify-between pb-5 border-b border-[#E4E4E7] dark:border-[#27272A]">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#E11D2E] font-bold">
                AKSES INTERNAL
              </span>
              <h2 className="mt-1 font-display text-2xl font-extrabold tracking-[-0.03em]">
                Masuk Portal Redaksi
              </h2>
            </div>
            <Lock className="h-5 w-5 text-[#52525B]" />
          </div>

          {error && (
            <div className="mt-5 border border-[#E11D2E] bg-[#E11D2E]/10 px-4 py-3 text-xs font-medium text-[#E11D2E]">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="mt-6 space-y-5">
            <div>
              <label
                htmlFor="email"
                className="block font-display text-xs font-bold uppercase tracking-[0.08em] mb-2"
              >
                ID / Email Redaksi
              </label>
              <input
                id="email"
                type="email"
                required
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@publikum.id"
                className="w-full border border-[#E4E4E7] dark:border-[#27272A] bg-transparent px-4 py-3 text-sm focus:border-[#0B0B0D] dark:focus:border-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block font-display text-xs font-bold uppercase tracking-[0.08em] mb-2"
              >
                Kata Sandi
              </label>
              <input
                id="password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full border border-[#E4E4E7] dark:border-[#27272A] bg-transparent px-4 py-3 text-sm focus:border-[#0B0B0D] dark:focus:border-white focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#0B0B0D] dark:bg-[#E11D2E] px-5 py-3.5 font-display text-xs font-extrabold uppercase tracking-[0.1em] text-white hover:bg-[#E11D2E] dark:hover:bg-white dark:hover:text-[#0B0B0D] transition-colors disabled:opacity-50"
            >
              {loading ? "Memverifikasi..." : "Masuk Meja Redaksi"}
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <p className="mt-6 text-xs text-[#52525B] dark:text-[#A1A1AA]">
            Belum memiliki akun redaksi? Minta pembuatan ID &amp; kata sandi
            resmi kepada Pemimpin Redaksi PUBLIKUM.
          </p>
        </div>
      </div>
    </div>
  );
}

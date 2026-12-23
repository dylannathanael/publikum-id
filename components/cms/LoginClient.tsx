"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Lock, ShieldCheck } from "lucide-react";
import { PublikumLockup } from "@/components/brand/PublikumLogo";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { UserRole } from "@/lib/types";

interface LoginClientProps {
  supabaseReady: boolean;
}

const DEMO_ROLES: {
  role: UserRole;
  name: string;
  title: string;
  desc: string;
}[] = [
  {
    role: "pemred",
    name: "Redaksi PUBLIKUM",
    title: "Pemimpin Redaksi",
    desc: "Akses penuh: terbitkan berita, Breaking/Headline Utama, dan kelola peran tim redaksi.",
  },
  {
    role: "editor",
    name: "Meja Editor PUBLIKUM",
    title: "Editor Desk",
    desc: "Tinjau naskah, sunting, terbitkan ke publik, dan ekspor Kartu IG.",
  },
  {
    role: "wartawan",
    name: "Tim Liputan PUBLIKUM",
    title: "Wartawan",
    desc: "Tulis draf berita, susun linimasa Kronik, dan kirim ke Editor (tidak dapat terbit mandiri).",
  },
];

export function LoginClient({ supabaseReady }: LoginClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTarget = searchParams.get("redirect") || "/redaksi";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [demoModeEnabled, setDemoModeEnabled] = useState(!supabaseReady);
  const [selectedDemoRole, setSelectedDemoRole] = useState<UserRole>("pemred");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSupabaseLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const supabase = createSupabaseBrowserClient();
      if (!supabase) {
        setError(
          "Supabase belum dikonfigurasi di .env.local. Aktifkan Mode Demo Redaksi di bawah untuk menguji seluruh fitur CMS."
        );
        setLoading(false);
        return;
      }

      const { error: authError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (authError) {
        setError(authError.message);
        setLoading(false);
        return;
      }

      router.push(redirectTarget);
      router.refresh();
    } catch {
      setError("Gagal menghubungi layanan autentikasi.");
      setLoading(false);
    }
  };

  const handleDemoLogin = async (role: UserRole = selectedDemoRole) => {
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/cms/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role }),
      });
      if (!res.ok) {
        setError("Gagal mengaktifkan sesi demo redaksi.");
        setLoading(false);
        return;
      }
      router.push(redirectTarget);
      router.refresh();
    } catch {
      setError("Terjadi kesalahan saat masuk mode demo.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-white dark:bg-[#0B0B0D] text-[#0B0B0D] dark:text-[#F8F8F6]">
      {/* Left Architectural Obsidian Editorial Panel */}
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
              Disiplin verifikasi, kontrol alur sunting multi-peran, pembuat
              linimasa Kronik, dan ekspor kartu visual 1080×1350 dalam satu meja
              kerja bersih.
            </p>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#27272A] space-y-2 text-xs text-[#A1A1AA]">
          <p className="font-mono uppercase tracking-[0.08em] text-white">
            Standar Editorial Terkunci
          </p>
          <p>
            • Setiap publikasi wajib menyertakan atribusi Kredit Foto terverifikasi.
          </p>
          <p>
            • Pemisahan hak akses Wartawan, Editor Desk, dan Pemimpin Redaksi via
            Supabase RLS.
          </p>
        </div>
      </div>

      {/* Right Authentication Canvas */}
      <div className="lg:col-span-7 p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
        <div className="mx-auto w-full max-w-md">
          <div className="flex items-center justify-between pb-5 border-b border-[#E4E4E7] dark:border-[#27272A]">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#E11D2E] font-bold">
                PORTAL REDAKSI
              </span>
              <h2 className="mt-1 font-display text-2xl font-extrabold tracking-[-0.03em]">
                Masuk Meja Redaksi
              </h2>
            </div>
            <Lock className="h-5 w-5 text-[#52525B]" />
          </div>

          {!supabaseReady && (
            <div className="mt-6 border border-[#E4E4E7] dark:border-[#27272A] border-l-[3px] border-l-[#E11D2E] bg-[#F4F4F0] dark:bg-[#141418] p-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-display text-xs font-extrabold uppercase tracking-[0.08em]">
                    Mode Demo Redaksi Tersedia
                  </p>
                  <p className="mt-1 text-xs text-[#52525B] dark:text-[#A1A1AA]">
                    Kredensial Supabase di <code className="font-mono">.env.local</code>{" "}
                    belum terdeteksi. Anda dapat langsung menguji seluruh CMS.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setDemoModeEnabled((prev) => !prev)}
                  className={`shrink-0 px-2.5 py-1 font-mono text-[10px] font-bold uppercase ${
                    demoModeEnabled
                      ? "bg-[#E11D2E] text-white"
                      : "border border-[#0B0B0D] dark:border-white"
                  }`}
                >
                  {demoModeEnabled ? "AKTIF" : "AKTIFKAN"}
                </button>
              </div>
            </div>
          )}

          {error && (
            <div className="mt-5 border border-[#E11D2E] bg-[#E11D2E]/10 px-4 py-3 text-xs font-medium text-[#E11D2E]">
              {error}
            </div>
          )}

          {demoModeEnabled && !supabaseReady ? (
            <div className="mt-6 space-y-4">
              <p className="font-display text-xs font-extrabold uppercase tracking-[0.1em] text-[#52525B] dark:text-[#A1A1AA]">
                Pilih Peran Pengujian Redaksi
              </p>

              <div className="space-y-2.5">
                {DEMO_ROLES.map((item) => (
                  <button
                    key={item.role}
                    type="button"
                    onClick={() => setSelectedDemoRole(item.role)}
                    className={`w-full text-left border p-4 transition-colors ${
                      selectedDemoRole === item.role
                        ? "border-[#E11D2E] bg-[#F4F4F0] dark:bg-[#141418]"
                        : "border-[#E4E4E7] dark:border-[#27272A] hover:border-[#0B0B0D] dark:hover:border-white"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display text-sm font-extrabold">
                        {item.title}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#E11D2E]">
                        {item.name}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#52525B] dark:text-[#A1A1AA]">
                      {item.desc}
                    </p>
                  </button>
                ))}
              </div>

              <button
                type="button"
                disabled={loading}
                onClick={() => handleDemoLogin(selectedDemoRole)}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#0B0B0D] dark:bg-[#E11D2E] px-5 py-3.5 font-display text-xs font-extrabold uppercase tracking-[0.1em] text-white hover:bg-[#E11D2E] dark:hover:bg-white dark:hover:text-[#0B0B0D] transition-colors disabled:opacity-50"
              >
                <ShieldCheck className="h-4 w-4" />
                {loading ? "Memuat Ruang Redaksi..." : "Masuk dengan Mode Demo"}
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => setDemoModeEnabled(false)}
                className="w-full text-center text-xs text-[#52525B] hover:text-[#0B0B0D] dark:hover:text-white underline underline-offset-4"
              >
                Atau tampilkan formulir login email &amp; sandi Supabase
              </button>
            </div>
          ) : (
            <form onSubmit={handleSupabaseLogin} className="mt-6 space-y-5">
              <div>
                <label
                  htmlFor="email"
                  className="block font-display text-xs font-bold uppercase tracking-[0.08em] mb-2"
                >
                  Email Redaksi
                </label>
                <input
                  id="email"
                  type="email"
                  required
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
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full border border-[#E4E4E7] dark:border-[#27272A] bg-transparent px-4 py-3 text-sm focus:border-[#0B0B0D] dark:focus:border-white focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#0B0B0D] dark:bg-[#E11D2E] px-5 py-3.5 font-display text-xs font-extrabold uppercase tracking-[0.1em] text-white hover:bg-[#E11D2E] transition-colors disabled:opacity-50"
              >
                {loading ? "Memverifikasi..." : "Masuk Portal Redaksi"}
                <ArrowRight className="h-4 w-4" />
              </button>

              {!supabaseReady && (
                <button
                  type="button"
                  onClick={() => setDemoModeEnabled(true)}
                  className="w-full border border-[#E4E4E7] dark:border-[#27272A] px-4 py-2.5 font-display text-xs font-bold uppercase tracking-[0.08em] hover:border-[#E11D2E] hover:text-[#E11D2E] transition-colors"
                >
                  Kembali ke Mode Demo Redaksi
                </button>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

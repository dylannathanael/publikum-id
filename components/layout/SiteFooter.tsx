"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PublikumLockup } from "@/components/brand/PublikumLogo";
import { RUBRICS } from "@/lib/types";

export function SiteFooter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="border-t border-[#E4E4E7] dark:border-[#27272A] bg-[#F4F4F0] dark:bg-[#0B0B0D] text-[#0B0B0D] dark:text-[#F8F8F6]">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 pb-12 border-b border-[#E4E4E7] dark:border-[#27272A]">
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-block">
              <PublikumLockup monogramSize={30} />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
              Portal berita digital modern Indonesia untuk pembaca lintas generasi.
              Mengutamakan verifikasi fakta, konteks data, dan tata letak baca
              yang jernih.
            </p>
            <div className="flex items-center gap-4 pt-1 text-xs font-mono uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA]">
              <a
                href="https://instagram.com/publikum.id"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#E11D2E] transition-colors"
              >
                IG @publikum.id
              </a>
              <span>•</span>
              <a
                href="https://x.com/publikum_id"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#E11D2E] transition-colors"
              >
                X @publikum_id
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-extrabold uppercase tracking-[0.12em] text-[#52525B] dark:text-[#A1A1AA]">
              Rubrik
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm font-medium">
              {RUBRICS.map((rubric) => (
                <li key={rubric.slug}>
                  <Link
                    href={`/rubrik/${rubric.slug}`}
                    className="hover:text-[#E11D2E] transition-colors"
                  >
                    {rubric.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-extrabold uppercase tracking-[0.12em] text-[#52525B] dark:text-[#A1A1AA]">
              Redaksi
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm font-medium">
              <li>
                <Link
                  href="/tentang"
                  className="hover:text-[#E11D2E] transition-colors"
                >
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link
                  href="/profil"
                  className="hover:text-[#E11D2E] transition-colors"
                >
                  Susunan Redaksi
                </Link>
              </li>
              <li>
                <Link
                  href="/pedoman-media-siber"
                  className="hover:text-[#E11D2E] transition-colors"
                >
                  Pedoman Media Siber
                </Link>
              </li>
              <li>
                <Link
                  href="/kebijakan-koreksi"
                  className="hover:text-[#E11D2E] transition-colors"
                >
                  Kebijakan Koreksi
                </Link>
              </li>
              <li>
                <Link
                  href="/hak-jawab"
                  className="hover:text-[#E11D2E] transition-colors"
                >
                  Hak Jawab
                </Link>
              </li>
              <li>
                <Link
                  href="/kontak"
                  className="hover:text-[#E11D2E] transition-colors"
                >
                  Kontak &amp; Iklan
                </Link>
              </li>
              <li>
                <a
                  href="/feed.xml"
                  className="hover:text-[#E11D2E] transition-colors"
                >
                  RSS Feed
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <div className="border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#141418] p-6">
              <div className="flex items-center gap-2 text-xs font-display font-extrabold uppercase tracking-[0.12em] text-[#E11D2E]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#E11D2E]" />
                Buletin Harian • 07.00 WIB
              </div>
              <h3 className="mt-2 font-display text-lg font-extrabold tracking-[-0.025em]">
                Ringkasan Pagi PUBLIKUM
              </h3>
              <p className="mt-1.5 font-editorial text-sm italic text-[#52525B] dark:text-[#A1A1AA]">
                Dapatkan lima laporan utama pilihan redaksi langsung ke surel
                Anda setiap pagi.
              </p>

              {subscribed ? (
                <div className="mt-4 flex items-center gap-2 border border-[#0B0B0D] dark:border-white bg-[#F4F4F0] dark:bg-[#0B0B0D] px-3.5 py-2.5 text-xs font-semibold">
                  <Check className="h-4 w-4 text-[#E11D2E]" />
                  Berhasil berlangganan Buletin Pagi PUBLIKUM.
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="mt-4 flex items-stretch"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alamat@email.com"
                    className="w-full border border-[#E4E4E7] dark:border-[#27272A] bg-transparent px-3 py-2.5 text-sm focus:border-[#0B0B0D] dark:focus:border-white focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex shrink-0 items-center gap-1.5 bg-[#0B0B0D] dark:bg-[#E11D2E] px-4 py-2.5 font-display text-xs font-bold uppercase tracking-[0.08em] text-white hover:bg-[#E11D2E] transition-colors"
                  >
                    Daftar
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#52525B] dark:text-[#A1A1AA]">
          <p>© {new Date().getFullYear()} PUBLIKUM (publikum.id). Hak cipta dilindungi.</p>
          <p className="font-mono text-xs">
            Jakarta, Indonesia • Newsroom Digital Independen
          </p>
        </div>
      </div>
    </footer>
  );
}

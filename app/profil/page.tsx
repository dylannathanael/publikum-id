import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Mail, MapPin, ShieldCheck } from "lucide-react";
import { PublicShell } from "@/components/layout/PublicShell";
import { PublikumLockup } from "@/components/brand/PublikumLogo";
import { RUBRICS } from "@/lib/types";

export const metadata: Metadata = {
  title: "Profil & Redaksi",
  description:
    "Mengenal PUBLIKUM (publikum.id), visi jurnalisme independen, standar redaksi, serta informasi kerjasama iklan dan media partner.",
};

export default function ProfilRedaksiPage() {
  return (
    <PublicShell>
      {/* Masthead */}
      <section className="border-b border-[#E4E4E7] dark:border-[#27272A] bg-[#0B0B0D] text-white">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.08em] text-[#A1A1AA] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Beranda
          </Link>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <PublikumLockup monogramSize={36} variant="light" />
              <div className="mt-6 h-[2px] w-16 bg-[#E11D2E]" />
              <h1 className="mt-6 font-display text-3xl sm:text-5xl font-extrabold leading-[1.08] tracking-[-0.03em]">
                Jurnalisme Jernih untuk Generasi yang Menghargai Konteks.
              </h1>
              <p className="mt-4 max-w-2xl font-editorial italic text-lg sm:text-xl text-[#D4D4D8] leading-relaxed">
                PUBLIKUM (publikum.id) lahir sebagai ruang berita digital
                independen Indonesia—memadukan disiplin verifikasi meja redaksi
                dengan desain baca modern yang cepat, tenang, dan berbasis data.
              </p>
            </div>
            <div className="lg:col-span-4 border border-[#27272A] bg-[#141418] p-5 space-y-2 text-xs">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#E11D2E] font-bold">
                PRINSIP REDAKSI
              </p>
              <p className="text-[#E4E4E7]">
                1. Fakta terverifikasi sebelum kecepatan.
              </p>
              <p className="text-[#E4E4E7]">
                2. Bebas judul jebakan klik (clickbait) &amp; iklan pop-up.
              </p>
              <p className="text-[#E4E4E7]">
                3. Pemisahan tegas antara laporan editorial dan ruang mitra.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5 Rubrics Overview */}
      <section className="border-b border-[#E4E4E7] dark:border-[#27272A] bg-[#F4F4F0] dark:bg-[#141418] py-12">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#E11D2E] font-bold">
            Lima Pilar Liputan
          </span>
          <h2 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.03em]">
            Fokus Editorial PUBLIKUM
          </h2>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#0B0B0D] divide-y sm:divide-y-0 sm:divide-x divide-[#E4E4E7] dark:divide-[#27272A]">
            {RUBRICS.map((r, idx) => (
              <Link
                key={r.slug}
                href={`/rubrik/${r.slug}`}
                className="group p-5 flex flex-col justify-between hover:bg-[#F4F4F0] dark:hover:bg-[#141418] transition-colors"
              >
                <div>
                  <span className="font-mono text-[10px] text-[#E11D2E] font-bold">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-1.5 font-display text-sm font-extrabold uppercase tracking-[0.06em] group-hover:text-[#E11D2E]">
                    {r.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                    {r.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Susunan Redaksi — Intentionally empty/collective until official roster is announced */}
      <section className="border-b border-[#E4E4E7] dark:border-[#27272A] py-14">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-[#0B0B0D] dark:border-white">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#E11D2E] font-bold">
                Meja Redaksi
              </span>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.03em]">
                Susunan Redaksi
              </h2>
            </div>
            <Link
              href="/pedoman-media-siber"
              className="inline-flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-[0.08em] hover:text-[#E11D2E]"
            >
              <ShieldCheck className="h-4 w-4 text-[#E11D2E]" />
              Pedoman Media Siber
            </Link>
          </div>

          <div className="mt-8 border border-[#E4E4E7] dark:border-[#27272A] border-l-[3px] border-l-[#E11D2E] bg-[#F4F4F0] dark:bg-[#141418] p-7 sm:p-9">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#E11D2E] font-bold">
              REDAKSI PUBLIKUM
            </p>
            <h3 className="mt-2 font-display text-xl sm:text-2xl font-extrabold tracking-[-0.025em]">
              Susunan Redaksi Sedang dalam Tahap Pembaruan
            </h3>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
              Saat ini seluruh laporan, kurasi berita, dan penyuntingan di{" "}
              <strong className="text-ink">publikum.id</strong> dikelola serta
              diterbitkan secara kolektif oleh{" "}
              <strong className="text-ink">Redaksi PUBLIKUM</strong>. Daftar
              lengkap susunan redaksi akan dipublikasikan secara resmi pada
              halaman ini setelah struktur meja redaksi rampung.
            </p>
          </div>
        </div>
      </section>

      {/* Kontak Redaksi & Kerjasama Iklan (#kerjasama) */}
      <section id="kerjasama" className="py-14 bg-[#F4F4F0] dark:bg-[#111114]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-6 border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#0B0B0D] p-7">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#E11D2E] font-bold">
                KONTAK REDAKSI
              </span>
              <h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-[-0.025em]">
                Kirim Rilis, Tip Berita, atau Esai Opini
              </h2>
              <div className="mt-5 space-y-3 text-sm text-[#52525B] dark:text-[#A1A1AA]">
                <p className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-[#E11D2E] shrink-0" />
                  <span>
                    Redaksi &amp; Hak Jawab:{" "}
                    <strong className="font-mono text-ink">
                      redaksi@publikum.id
                    </strong>
                  </span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-[#E11D2E] shrink-0" />
                  <span>
                    Kontribusi Esai Opini:{" "}
                    <strong className="font-mono text-ink">
                      opini@publikum.id
                    </strong>
                  </span>
                </p>
                <p className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 text-[#E11D2E] shrink-0 mt-0.5" />
                  <span>Jakarta, Indonesia — Ruang Redaksi PUBLIKUM</span>
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#0B0B0D] p-7">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#E11D2E] font-bold">
                RUANG MITRA &amp; IKLAN
              </span>
              <h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-[-0.025em]">
                Kerjasama Brand &amp; Penempatan Iklan Editorial
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                Kami menyediakan format iklan bersih tanpa pop-up (Leaderboard
                970×90, In-Feed 728×90, In-Article Partner Card, dan Sponsor
                Buletin Pagi) yang menghormati kenyamanan pembaca.
              </p>
              <div className="mt-5 pt-4 border-t border-[#E4E4E7] dark:border-[#27272A] flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-xs font-bold">
                  bisnis@publikum.id
                </span>
                <span className="bg-[#0B0B0D] dark:bg-[#E11D2E] px-4 py-2 font-display text-[11px] font-extrabold uppercase tracking-[0.08em] text-white">
                  Media Kit 2027 Tersedia
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}

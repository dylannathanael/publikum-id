import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Mail, MapPin, ShieldCheck } from "lucide-react";
import { PublicShell } from "@/components/layout/PublicShell";
import { RUBRICS } from "@/lib/types";
import { EDITORIAL_CONFIG } from "../../src/config/editorial";

export const metadata: Metadata = {
  title: "Profil & Susunan Redaksi",
  description:
    "Badan hukum penerbit, susunan redaksi, alamat redaksi, pedoman media siber, dan mekanisme hak jawab PUBLIKUM (publikum.id).",
  alternates: { canonical: "/profil/" },
};

export default function ProfilRedaksiPage() {
  const { legalEntity, address, emails, roster, cyberMediaSummary, hakJawabSteps } =
    EDITORIAL_CONFIG;

  return (
    <PublicShell>
      {/* Masthead */}
      <section className="border-b border-[#E4E4E7] dark:border-[#27272A] bg-[#0B0B0D] text-white">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.08em] text-[#A1A1AA] hover:text-white mb-6"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Beranda
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#E11D2E]">
                Profil &amp; Transparansi Editorial
              </p>
              <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold tracking-[-0.02em] leading-[1.1]">
                Tentang PUBLIKUM &amp; Susunan Redaksi
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#D4D4D8]">
                PUBLIKUM (publikum.id) adalah ruang berita digital modern
                Indonesia yang memadukan disiplin verifikasi meja redaksi dengan
                format baca tajam, jernih, dan mudah diakses.
              </p>
            </div>
            <div className="lg:col-span-4 border border-[#27272A] bg-[#141418] p-5 space-y-2.5 text-sm rounded-[2px]">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#E11D2E] font-bold">
                Prinsip Redaksi
              </p>
              <p className="text-[#E4E4E7]">
                1. Fakta terverifikasi sebelum kecepatan.
              </p>
              <p className="text-[#E4E4E7]">
                2. Bebas jebakan klik &amp; iklan pop-up.
              </p>
              <p className="text-[#E4E4E7]">
                3. Pemisahan tegas antara laporan editorial dan ruang iklan.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Badan Hukum & Identitas Penerbit */}
      <section className="border-b border-[#E4E4E7] dark:border-[#27272A] py-12">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#E11D2E] font-bold">
            Identitas Penerbit
          </p>
          <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold tracking-[-0.02em]">
            Badan Hukum &amp; Ruang Redaksi
          </h2>

          <div className="mt-6 overflow-x-auto border border-[#E4E4E7] dark:border-[#27272A]">
            <table className="w-full text-left text-sm">
              <tbody className="divide-y divide-[#E4E4E7] dark:divide-[#27272A]">
                <tr>
                  <th className="w-1/3 bg-[#F4F4F0] dark:bg-[#141418] px-5 py-3.5 font-semibold text-[#0B0B0D] dark:text-white">
                    Badan Hukum Penerbit
                  </th>
                  <td className="px-5 py-3.5 text-[#52525B] dark:text-[#D4D4D8]">
                    {legalEntity.companyName}
                  </td>
                </tr>
                <tr>
                  <th className="bg-[#F4F4F0] dark:bg-[#141418] px-5 py-3.5 font-semibold text-[#0B0B0D] dark:text-white">
                    Nomor SK Kemenkumham
                  </th>
                  <td className="px-5 py-3.5 font-mono text-sm text-[#52525B] dark:text-[#D4D4D8]">
                    {legalEntity.skKemenkumham}
                  </td>
                </tr>
                <tr>
                  <th className="bg-[#F4F4F0] dark:bg-[#141418] px-5 py-3.5 font-semibold text-[#0B0B0D] dark:text-white">
                    Alamat Ruang Redaksi
                  </th>
                  <td className="px-5 py-3.5 text-[#52525B] dark:text-[#D4D4D8]">
                    {address.street}, {address.city}, {address.province}{" "}
                    {address.postalCode}, {address.country}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Susunan Redaksi Table from src/config/editorial.ts */}
      <section className="border-b border-[#E4E4E7] dark:border-[#27272A] py-12 bg-[#F4F4F0]/50 dark:bg-[#111114]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-[#0B0B0D] dark:border-white">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#E11D2E] font-bold">
                Meja Redaksi
              </p>
              <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold tracking-[-0.02em]">
                Susunan Redaksi
              </h2>
            </div>
            <Link
              href="/pedoman-media-siber"
              className="inline-flex items-center gap-1.5 font-sans text-xs font-bold uppercase tracking-[0.08em] hover:text-[#E11D2E]"
            >
              <ShieldCheck className="h-4 w-4 text-[#E11D2E]" />
              Pedoman Media Siber Lengkap
            </Link>
          </div>

          <div className="mt-6 overflow-x-auto border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#0B0B0D]">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#E4E4E7] dark:border-[#27272A] bg-[#F4F4F0] dark:bg-[#141418]">
                <tr>
                  <th className="px-5 py-3 font-sans text-xs font-bold uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA]">
                    Jabatan
                  </th>
                  <th className="px-5 py-3 font-sans text-xs font-bold uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA]">
                    Nama
                  </th>
                  <th className="px-5 py-3 font-sans text-xs font-bold uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA]">
                    Keterangan
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4E4E7] dark:divide-[#27272A]">
                {roster.map((member) => (
                  <tr key={member.role}>
                    <td className="px-5 py-4 font-semibold text-[#0B0B0D] dark:text-white whitespace-nowrap">
                      {member.role}
                    </td>
                    <td className="px-5 py-4 text-[#0B0B0D] dark:text-[#F8F8F6]">
                      {member.name}
                    </td>
                    <td className="px-5 py-4 text-[#52525B] dark:text-[#A1A1AA]">
                      {member.note || "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Ringkasan Pedoman Media Siber & Hak Jawab */}
      <section className="border-b border-[#E4E4E7] dark:border-[#27272A] py-12">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="border border-[#E4E4E7] dark:border-[#27272A] p-7 rounded-[2px]">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#E11D2E] font-bold">
              Standar Dewan Pers
            </p>
            <h2 className="mt-1.5 font-serif text-2xl font-semibold">
              Ringkasan Pedoman Media Siber
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#52525B] dark:text-[#D4D4D8] list-disc pl-5">
              {cyberMediaSummary.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="mt-5 pt-4 border-t border-[#E4E4E7] dark:border-[#27272A]">
              <Link
                href="/pedoman-media-siber"
                className="text-xs font-bold uppercase tracking-[0.08em] text-[#E11D2E] hover:underline"
              >
                Baca Pedoman Media Siber Lengkap →
              </Link>
            </div>
          </div>

          <div className="border border-[#E4E4E7] dark:border-[#27272A] p-7 rounded-[2px]">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#E11D2E] font-bold">
              UU Pers No. 40 Tahun 1999
            </p>
            <h2 className="mt-1.5 font-serif text-2xl font-semibold">
              Mekanisme Hak Jawab &amp; Koreksi
            </h2>
            <ol className="mt-4 space-y-3 text-sm leading-relaxed text-[#52525B] dark:text-[#D4D4D8] list-decimal pl-5">
              {hakJawabSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <div className="mt-5 pt-4 border-t border-[#E4E4E7] dark:border-[#27272A] flex flex-wrap gap-5">
              <Link
                href="/hak-jawab"
                className="text-xs font-bold uppercase tracking-[0.08em] text-[#E11D2E] hover:underline"
              >
                Halaman Hak Jawab →
              </Link>
              <Link
                href="/kebijakan-koreksi"
                className="text-xs font-bold uppercase tracking-[0.08em] text-[#0B0B0D] dark:text-white hover:text-[#E11D2E] hover:underline"
              >
                Kebijakan Koreksi →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5 Rubrics Overview */}
      <section className="border-b border-[#E4E4E7] dark:border-[#27272A] bg-[#F4F4F0] dark:bg-[#141418] py-12">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#E11D2E] font-bold">
            Lima Pilar Liputan
          </span>
          <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold tracking-[-0.02em]">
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
                  <span className="font-mono text-xs text-[#E11D2E] font-bold">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-1.5 font-sans text-sm font-extrabold uppercase tracking-[0.06em] group-hover:text-[#E11D2E]">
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

      {/* Kontak Redaksi & Kerjasama Iklan */}
      <section id="kerjasama" className="py-14">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-6 border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#0B0B0D] p-7 rounded-[2px]">
              <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#E11D2E] font-bold">
                Kontak Redaksi
              </span>
              <h2 className="mt-1.5 font-serif text-2xl font-semibold">
                Kirim Rilis, Tip Berita, atau Esai Opini
              </h2>
              <div className="mt-5 space-y-3 text-sm text-[#52525B] dark:text-[#D4D4D8]">
                <p className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-[#E11D2E] shrink-0" />
                  <span>
                    Redaksi &amp; Hak Jawab:{" "}
                    <a
                      href={`mailto:${emails.redaksi}`}
                      className="font-mono text-[#0B0B0D] dark:text-white underline decoration-[#E11D2E]"
                    >
                      {emails.redaksi}
                    </a>
                  </span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-[#E11D2E] shrink-0" />
                  <span>
                    Kontribusi Esai Opini:{" "}
                    <a
                      href={`mailto:${emails.opini}`}
                      className="font-mono text-[#0B0B0D] dark:text-white underline decoration-[#E11D2E]"
                    >
                      {emails.opini}
                    </a>
                  </span>
                </p>
                <p className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 text-[#E11D2E] shrink-0 mt-0.5" />
                  <span>
                    {address.city}, {address.country} — Ruang Redaksi PUBLIKUM
                  </span>
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#0B0B0D] p-7 rounded-[2px]">
              <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#E11D2E] font-bold">
                Ruang Mitra &amp; Iklan
              </span>
              <h2 className="mt-1.5 font-serif text-2xl font-semibold">
                Kerjasama Brand &amp; Penempatan Iklan Editorial
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#52525B] dark:text-[#D4D4D8]">
                Kami menyediakan format iklan bersih tanpa pop-up (Masthead
                Leaderboard, Skyscraper Desktop, In-Feed, dan In-Article Partner
                Card) yang menghormati kenyamanan pembaca.
              </p>
              <div className="mt-5 pt-4 border-t border-[#E4E4E7] dark:border-[#27272A] flex flex-wrap items-center justify-between gap-3">
                <a
                  href={`mailto:${emails.bisnis}`}
                  className="font-mono text-sm font-bold text-[#0B0B0D] dark:text-white underline decoration-[#E11D2E]"
                >
                  {emails.bisnis}
                </a>
                <Link
                  href="/kontak"
                  className="bg-[#0B0B0D] dark:bg-[#E11D2E] px-4 py-2 font-sans text-xs font-bold uppercase tracking-[0.08em] text-white"
                >
                  Hubungi Kami
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}

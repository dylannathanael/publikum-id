import type { Metadata } from "next";
import Link from "next/link";
import { PublicShell } from "@/components/layout/PublicShell";

export const metadata: Metadata = {
  title: "Kontak Redaksi",
  description:
    "Hubungi Redaksi PUBLIKUM untuk rilis pers, klarifikasi, koreksi berita, dan kerja sama iklan.",
  alternates: { canonical: "/kontak/" },
};

export default function KontakPage() {
  return (
    <PublicShell>
      <article className="mx-auto max-w-[820px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#E11D2E] mb-3">
          Hubungi Kami
        </p>
        <h1 className="font-display-tight text-3xl sm:text-5xl font-extrabold text-[#0B0B0D] dark:text-white mb-6">
          Kontak Redaksi &amp; Kerja Sama
        </h1>
        <p className="font-editorial-deck text-xl text-[#52525B] dark:text-[#A1A1AA] mb-10 pb-8 border-b border-[#E4E4E7] dark:border-[#27272A]">
          Kami terbuka menerima masukan pembaca, rilis pers, pengajuan hak
          jawab, serta kolaborasi komersial.
        </p>

        <div className="grid sm:grid-cols-2 gap-6 mb-10">
          <div className="border border-[#E4E4E7] dark:border-[#27272A] p-6 bg-[#F4F4F0]/60 dark:bg-[#111114]">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#E11D2E] mb-2">
              Meja Redaksi
            </p>
            <h2 className="font-display-tight text-xl font-bold mb-2">
              Berita, Rilis &amp; Koreksi
            </h2>
            <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] mb-3">
              Untuk pengiriman rilis pers, informasi liputan, koreksi fakta, dan
              pengajuan naskah opini.
            </p>
            <a
              href="mailto:redaksi@publikum.id"
              className="text-sm font-semibold text-[#0B0B0D] dark:text-white underline decoration-[#E11D2E] underline-offset-4"
            >
              redaksi@publikum.id
            </a>
          </div>

          <div className="border border-[#E4E4E7] dark:border-[#27272A] p-6 bg-[#F4F4F0]/60 dark:bg-[#111114]">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#E11D2E] mb-2">
              Komersial &amp; Iklan
            </p>
            <h2 className="font-display-tight text-xl font-bold mb-2">
              Kerja Sama &amp; Pemasangan Iklan
            </h2>
            <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] mb-3">
              Untuk pemasangan banner, advertorial berlabel jelas, dan program
              kemitraan merek.
            </p>
            <a
              href="mailto:iklan@publikum.id"
              className="text-sm font-semibold text-[#0B0B0D] dark:text-white underline decoration-[#E11D2E] underline-offset-4"
            >
              iklan@publikum.id
            </a>
          </div>
        </div>

        <div className="article-prose">
          <h2>Media Sosial Resmi</h2>
          <ul>
            <li>Instagram: @publikum.id</li>
            <li>X (Twitter): @publikum_id</li>
          </ul>
          <p>
            Untuk permintaan klarifikasi atau keberatan atas pemberitaan,
            silakan baca tata cara resmi di halaman{" "}
            <Link href="/hak-jawab">Hak Jawab</Link>.
          </p>
        </div>
      </article>
    </PublicShell>
  );
}

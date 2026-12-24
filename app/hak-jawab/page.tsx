import type { Metadata } from "next";
import Link from "next/link";
import { PublicShell } from "@/components/layout/PublicShell";

export const metadata: Metadata = {
  title: "Hak Jawab",
  description:
    "Mekanisme pengajuan Hak Jawab dan Hak Koreksi di PUBLIKUM sesuai Undang-Undang Pers.",
  alternates: { canonical: "/hak-jawab/" },
};

export default function HakJawabPage() {
  return (
    <PublicShell>
      <article className="mx-auto max-w-[820px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#E11D2E] mb-3">
          Sesuai UU Pers No. 40 Tahun 1999
        </p>
        <h1 className="font-display-tight text-3xl sm:text-5xl font-extrabold text-[#0B0B0D] dark:text-white mb-6">
          Hak Jawab &amp; Hak Koreksi
        </h1>
        <p className="font-editorial-deck text-xl text-[#52525B] dark:text-[#A1A1AA] mb-10 pb-8 border-b border-[#E4E4E7] dark:border-[#27272A]">
          Setiap pihak yang merasa dirugikan oleh pemberitaan PUBLIKUM berhak
          memberikan tanggapan atau sanggahan secara proporsional.
        </p>

        <div className="article-prose space-y-6">
          <h2>Syarat Pengajuan</h2>
          <ul>
            <li>Mencantumkan identitas lengkap pemohon dan nomor kontak aktif.</li>
            <li>Menyertakan judul serta tautan artikel yang dipersoalkan.</li>
            <li>
              Menjelaskan bagian berita yang dinilai keliru beserta fakta atau
              dokumen pembanding.
            </li>
            <li>
              Tanggapan ditulis dengan bahasa yang sopan, faktual, dan tidak
              mengandung ujaran kebencian atau fitnah.
            </li>
          </ul>

          <h2>Proses &amp; Waktu Tindak Lanjut</h2>
          <p>
            Permohonan yang masuk melalui{" "}
            <a href="mailto:redaksi@publikum.id">redaksi@publikum.id</a> dengan
            subjek <strong>&ldquo;Hak Jawab — [Judul Artikel]&rdquo;</strong>{" "}
            akan ditinjau oleh redaksi selambat-lambatnya dalam 2×24 jam kerja.
            Hak jawab yang memenuhi syarat akan dimuat secara proporsional dan
            ditautkan pada berita terkait.
          </p>

          <p>
            Lihat juga <Link href="/kebijakan-koreksi">Kebijakan Koreksi</Link>{" "}
            dan <Link href="/pedoman-media-siber">Pedoman Media Siber</Link>.
          </p>
        </div>
      </article>
    </PublicShell>
  );
}

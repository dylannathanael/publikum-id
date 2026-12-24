import type { Metadata } from "next";
import Link from "next/link";
import { PublicShell } from "@/components/layout/PublicShell";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Mengenal PUBLIKUM (publikum.id), ruang berita digital modern Indonesia untuk Gen Z & Milenial.",
  alternates: { canonical: "/tentang/" },
};

export default function TentangPage() {
  return (
    <PublicShell>
      <article className="mx-auto max-w-[820px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#E11D2E] mb-3">
          Tentang PUBLIKUM
        </p>
        <h1 className="font-display-tight text-3xl sm:text-5xl font-extrabold text-[#0B0B0D] dark:text-white mb-6">
          Berita Terverifikasi &amp; Konteks Tajam untuk Generasi Baru Pembaca Indonesia
        </h1>
        <p className="font-editorial-deck text-xl text-[#52525B] dark:text-[#A1A1AA] mb-10 pb-8 border-b border-[#E4E4E7] dark:border-[#27272A]">
          PUBLIKUM (publikum.id) lahir untuk menyajikan laporan yang jernih,
          mudah dipahami, dan berpegang pada disiplin verifikasi tanpa sensasi
          berlebihan.
        </p>

        <div className="article-prose space-y-6">
          <h2>Misi Editorial</h2>
          <p>
            Di tengah arus informasi cepat di media sosial, pembaca muda
            membutuhkan rujukan yang mampu memilah fakta, menyajikan data
            dengan akurat, dan menjelaskan dampak nyata kebijakan publik terhadap
            kehidupan sehari-hari.
          </p>

          <h2>Lima Rubrik Utama</h2>
          <ul>
            <li>
              <strong>NASIONAL</strong> — Kebijakan publik, pemerintahan, hukum,
              dan isu nasional.
            </li>
            <li>
              <strong>KAPITAL</strong> — Ekonomi, bisnis, investasi, UMKM, pajak,
              karier, dan dampaknya pada finansial pembaca.
            </li>
            <li>
              <strong>KRONIK</strong> — Linimasa kronologis yang menelusuri
              rangkaian peristiwa secara runtut.
            </li>
            <li>
              <strong>URBAN &amp; TECH</strong> — Kultur kota, teknologi, AI,
              kebiasaan digital, dan gaya hidup kerja.
            </li>
            <li>
              <strong>OPINI</strong> — Esai analisis serta sudut pandang pakar
              dan praktisi.
            </li>
          </ul>

          <h2>Standar Verifikasi &amp; Transparansi</h2>
          <p>
            Setiap laporan yang diterbitkan di PUBLIKUM melalui proses
            penyuntingan redaksi, mencantumkan waktu terbit dan pembaruan
            (&ldquo;Diperbarui&rdquo;), serta menyertakan tautan sumber primer
            bila tersedia. Informasi mengenai perbaikan dapat dibaca pada
            halaman{" "}
            <Link href="/kebijakan-koreksi">Kebijakan Koreksi</Link> dan{" "}
            <Link href="/pedoman-media-siber">Pedoman Media Siber</Link>.
          </p>

          <h2>Halaman Kepercayaan Terkait</h2>
          <ul>
            <li>
              <Link href="/profil">Susunan Redaksi</Link>
            </li>
            <li>
              <Link href="/pedoman-media-siber">Pedoman Media Siber</Link>
            </li>
            <li>
              <Link href="/kebijakan-koreksi">Kebijakan Koreksi</Link>
            </li>
            <li>
              <Link href="/hak-jawab">Hak Jawab</Link>
            </li>
            <li>
              <Link href="/kontak">Kontak Redaksi</Link>
            </li>
          </ul>
        </div>
      </article>
    </PublicShell>
  );
}

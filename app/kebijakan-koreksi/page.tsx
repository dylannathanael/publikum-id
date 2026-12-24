import type { Metadata } from "next";
import Link from "next/link";
import { PublicShell } from "@/components/layout/PublicShell";

export const metadata: Metadata = {
  title: "Kebijakan Koreksi",
  description:
    "Standar pembaruan, ralat, dan koreksi fakta di ruang berita PUBLIKUM (publikum.id).",
  alternates: { canonical: "/kebijakan-koreksi/" },
};

export default function KebijakanKoreksiPage() {
  return (
    <PublicShell>
      <article className="mx-auto max-w-[820px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#E11D2E] mb-3">
          Akurasi &amp; Transparansi
        </p>
        <h1 className="font-display-tight text-3xl sm:text-5xl font-extrabold text-[#0B0B0D] dark:text-white mb-6">
          Kebijakan Koreksi &amp; Pembaruan Berita
        </h1>
        <p className="font-editorial-deck text-xl text-[#52525B] dark:text-[#A1A1AA] mb-10 pb-8 border-b border-[#E4E4E7] dark:border-[#27272A]">
          PUBLIKUM berkomitmen memperbaiki kekeliruan faktual secara cepat,
          terbuka, dan proporsional.
        </p>

        <div className="article-prose space-y-6">
          <h2>1. Prinsip Koreksi</h2>
          <p>
            Setiap kekeliruan fakta—baik angka, nama, jabatan, tanggal, maupun
            konteks—akan segera diverifikasi ulang dan diperbaiki pada artikel
            terkait. Kami tidak menghapus berita yang sudah terbit secara
            diam-diam untuk menutupi kesalahan.
          </p>

          <h2>2. Label Pembaruan</h2>
          <p>
            Artikel yang mengalami pembaruan data atau koreksi substansial akan
            menampilkan stempel waktu <strong>Diperbarui</strong> di bagian atas
            artikel agar pembaca mengetahui kapan informasi terakhir ditinjau.
          </p>

          <h2>3. Jenis Koreksi</h2>
          <ul>
            <li>
              <strong>Koreksi Kecil:</strong> Perbaikan ejaan, tanda baca, atau
              format yang tidak mengubah makna berita.
            </li>
            <li>
              <strong>Koreksi Substansial:</strong> Perbaikan data, kutipan,
              identitas narasumber, atau kesimpulan fakta disertai catatan
              perubahan.
            </li>
            <li>
              <strong>Pencabutan Berita:</strong> Hanya dilakukan bila berita
              terbukti melanggar kode etik jurnalistik berat atau tidak dapat
              diverifikasi sama sekali, dengan menyertakan penjelasan terbuka.
            </li>
          </ul>

          <h2>4. Cara Melaporkan Kekeliruan</h2>
          <p>
            Pembaca dapat mengajukan koreksi dengan menyertakan tautan artikel,
            bagian yang perlu diperbaiki, dan bukti pendukung melalui halaman{" "}
            <Link href="/kontak">Kontak Redaksi</Link> atau prosedur{" "}
            <Link href="/hak-jawab">Hak Jawab</Link>.
          </p>
        </div>
      </article>
    </PublicShell>
  );
}

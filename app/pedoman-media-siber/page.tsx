import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { PublicShell } from "@/components/layout/PublicShell";

export const metadata: Metadata = {
  title: "Pedoman Media Siber",
  description:
    "Pedoman Pemberitaan Media Siber PUBLIKUM (publikum.id) sesuai standar Dewan Pers dan Kode Etik Jurnalistik Indonesia.",
  alternates: { canonical: "/pedoman-media-siber/" },
};

const SECTIONS = [
  {
    num: "01",
    title: "Ruang Lingkup",
    points: [
      "Media Siber adalah segala bentuk media yang menggunakan wahana internet dan melaksanakan kegiatan jurnalistik, serta memenuhi persyaratan Undang-Undang Pers dan Standar Perusahaan Pers yang ditetapkan Dewan Pers.",
      "Isi Buatan Pengguna (User Generated Content) adalah segala isi yang dibuat dan atau dipublikasikan oleh pengguna media siber, antara lain artikel, gambar, komentar, suara, video, dan berbagai bentuk unggahan yang melekat pada media siber.",
    ],
  },
  {
    num: "02",
    title: "Verifikasi dan Keberimbangan Berita",
    points: [
      "Pada prinsipnya setiap berita harus melalui verifikasi.",
      "Berita yang dapat merugikan pihak lain memerlukan verifikasi pada berita yang sama untuk memenuhi prinsip akurasi dan keberimbangan.",
      "Ketentuan verifikasi dapat dikecualikan dengan syarat berita benar-benar mengandung kepentingan publik yang bersifat mendesak, sumber berita pertama jelas identitasnya, kredibel dan kompeten, serta subjek berita tidak diketahui keberadaannya dan atau tidak dapat diwawancarai.",
      "Media wajib memberikan penjelasan kepada pembaca bahwa berita tersebut masih memerlukan verifikasi lebih lanjut yang diupayakan dalam waktu secepatnya.",
    ],
  },
  {
    num: "03",
    title: "Isi Buatan Pengguna (User Generated Content)",
    points: [
      "PUBLIKUM mencantumkan syarat dan ketentuan mengenai Isi Buatan Pengguna yang tidak bertentangan dengan Undang-Undang Nomor 40 Tahun 1999 tentang Pers dan Kode Etik Jurnalistik secara terang dan jelas.",
      "PUBLIKUM berhak menyunting atau menghapus isi buatan pengguna yang mengandung kebohongan, fitnah, sadisme, pornografi, prasangka kebencian SARA, serta anjuran kekerasan.",
      "Mekanisme pengaduan atas isi buatan pengguna ditindaklanjuti secara proporsional selambat-lambatnya 2 × 24 jam setelah pengaduan diterima.",
    ],
  },
  {
    num: "04",
    title: "Ralat, Koreksi, dan Hak Jawab",
    points: [
      "Ralat, koreksi, dan hak jawab mengacu pada Undang-Undang Pers, Kode Etik Jurnalistik, dan Pedoman Hak Jawab yang ditetapkan Dewan Pers.",
      "Ralat, koreksi, dan atau hak jawab wajib ditautkan pada berita yang diralat, dikoreksi, atau diberi hak jawab, serta mencantumkan waktu pemuatan ralat tersebut.",
      "Bila suatu berita PUBLIKUM disebarluaskan oleh media siber lain, tanggung jawab PUBLIKUM terbatas pada berita yang dipublikasikan di publikum.id atau media di bawah otoritas teknisnya.",
    ],
  },
  {
    num: "05",
    title: "Pencabutan Berita",
    points: [
      "Berita yang sudah dipublikasikan tidak dapat dicabut karena alasan penyensoran dari pihak luar redaksi, kecuali terkait masalah SARA, kesusilaan, masa depan anak, pengalaman traumatik korban, atau pertimbangan khusus Dewan Pers.",
      "Pencabutan berita wajib disertai dengan alasan pencabutan dan diumumkan kepada publik secara transparan.",
    ],
  },
  {
    num: "06",
    title: "Iklan dan Konten Berbayar",
    points: [
      "PUBLIKUM membedakan secara tegas antara produk berita (editorial) dan produk iklan.",
      "Setiap berita, artikel, atau ruang yang merupakan iklan dan atau isi berbayar wajib mencantumkan keterangan 'Advertisement', 'Iklan', 'Advertorial', atau 'Ruang Mitra' secara jelas agar tidak menyesatkan pembaca.",
    ],
  },
  {
    num: "07",
    title: "Hak Cipta & Atribusi Foto",
    points: [
      "PUBLIKUM menghormati hak cipta sebagaimana diatur dalam peraturan perundang-undangan yang berlaku.",
      "Setiap foto jurnalistik yang terbit di publikum.id wajib mencantumkan atribusi Kredit Foto yang sah (jurnalis foto internal, agensi berita mitra, atau dokumentasi terverifikasi).",
    ],
  },
];

export default function PedomanMediaSiberPage() {
  return (
    <PublicShell>
      {/* Header Band */}
      <section className="border-b border-[#E4E4E7] dark:border-[#27272A] bg-[#F4F4F0] dark:bg-[#141418]">
        <div className="mx-auto max-w-[1040px] px-4 sm:px-6 py-10 sm:py-14">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA] hover:text-[#E11D2E]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Beranda PUBLIKUM
          </Link>

          <div className="mt-6 flex items-center gap-2 text-[11px] font-display font-extrabold uppercase tracking-[0.14em] text-[#E11D2E]">
            <ShieldCheck className="h-4 w-4" />
            STANDAR ETIK &amp; AKUNTABILITAS PERS
          </div>
          <h1 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold leading-[1.08] tracking-[-0.03em]">
            Pedoman Pemberitaan Media Siber
          </h1>
          <p className="mt-4 max-w-2xl font-editorial italic text-lg text-[#52525B] dark:text-[#A1A1AA]">
            Kemerdekaan berpendapat, kemerdekaan berekspresi, dan kemerdekaan
            pers adalah hak asasi manusia yang dilindungi Pancasila, UUD 1945,
            dan Deklarasi Universal Hak Asasi Manusia PBB.
          </p>
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA]">
            Mengacu pada Peraturan Dewan Pers Nomor: 1/Peraturan-DP/III/2012
          </p>
        </div>
      </section>

      {/* Structured Legal / Editorial Clauses */}
      <section className="mx-auto max-w-[1040px] px-4 sm:px-6 py-12">
        <div className="divide-y divide-[#E4E4E7] dark:divide-[#27272A] border-y border-[#E4E4E7] dark:border-[#27272A]">
          {SECTIONS.map((sec) => (
            <div
              key={sec.num}
              className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8"
            >
              <div className="md:col-span-4">
                <span className="font-mono text-xs font-bold text-[#E11D2E]">
                  PASAL {sec.num}
                </span>
                <h2 className="mt-1 font-display text-xl font-extrabold tracking-[-0.025em]">
                  {sec.title}
                </h2>
              </div>
              <div className="md:col-span-8">
                <ol className="space-y-3.5 text-[15.5px] leading-relaxed text-[#0B0B0D] dark:text-[#E4E4E7]">
                  {sec.points.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="font-mono text-xs font-bold text-[#52525B] dark:text-[#A1A1AA] mt-1 shrink-0">
                        {idx + 1}.
                      </span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          ))}
        </div>

        {/* Hak Jawab & Kontak Redaksi Callout */}
        <div className="mt-10 border border-[#E4E4E7] dark:border-[#27272A] border-l-[3px] border-l-[#E11D2E] bg-[#F4F4F0] dark:bg-[#141418] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-lg font-extrabold tracking-[-0.02em]">
              Pengajuan Hak Jawab, Koreksi, atau Pengaduan Konten
            </h3>
            <p className="mt-1.5 text-sm text-[#52525B] dark:text-[#A1A1AA]">
              Kirimkan tautan artikel beserta data pendukung ke{" "}
              <strong className="text-ink font-mono">redaksi@publikum.id</strong>{" "}
              dengan subjek <code className="font-mono">[HAK JAWAB]</code>. Tim
              Editor merespons maksimal dalam 2 × 24 jam kerja.
            </p>
          </div>
          <Link
            href="/profil"
            className="shrink-0 bg-[#0B0B0D] dark:bg-white px-5 py-2.5 font-display text-xs font-extrabold uppercase tracking-[0.08em] text-white dark:text-[#0B0B0D] hover:bg-[#E11D2E] dark:hover:bg-[#E11D2E] dark:hover:text-white transition-colors"
          >
            Lihat Profil Redaksi
          </Link>
        </div>
      </section>
    </PublicShell>
  );
}

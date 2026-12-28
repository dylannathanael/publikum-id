/**
 * Konfigurasi Resmi Editorial & Badan Hukum PUBLIKUM (publikum.id)
 *
 * PENTING: JANGAN mengarang nama orang, nomor SK Kemenkumham, atau alamat fisik.
 * Isi nilai aktual di file ini sebelum go-live untuk memenuhi standar transparansi
 * Dewan Pers, Google News, dan Google AdSense.
 */

export interface EditorialMember {
  role: string;
  name: string;
  note?: string;
}

export const EDITORIAL_CONFIG = {
  brandName: "PUBLIKUM",
  domain: "publikum.id",
  tagline: "Berita Terverifikasi & Konteks Tajam",

  // TODO: isi data aktual sebelum go-live
  legalEntity: {
    companyName: "[Isi Nama Badan Hukum Penerbit — mis. PT / Yayasan ...]",
    skKemenkumham: "[Isi Nomor SK Kemenkumham]",
    nib: "[Isi NIB / NPWP Perusahaan (opsional ditampilkan)]",
  },

  // TODO: isi data aktual sebelum go-live
  address: {
    street: "[Isi Nama Gedung / Jalan dan Nomor]",
    city: "Jakarta",
    province: "DKI Jakarta",
    postalCode: "[Kode Pos]",
    country: "Indonesia",
  },

  // Email resmi ruang redaksi & komersial
  emails: {
    redaksi: "redaksi@publikum.id",
    opini: "opini@publikum.id",
    bisnis: "bisnis@publikum.id",
    hakJawab: "redaksi@publikum.id",
  },

  // TODO: isi nama resmi penanggung jawab & staf sebelum go-live
  roster: [
    {
      role: "Pemimpin Redaksi / Penanggung Jawab",
      name: "[Isi Nama Lengkap Penanggung Jawab]",
      note: "Bertanggung jawab atas seluruh konten editorial sesuai UU Pers No. 40 Tahun 1999",
    },
    {
      role: "Redaktur Pelaksana",
      name: "[Isi Nama Lengkap Redaktur Pelaksana]",
      note: "Koordinasi liputan harian dan verifikasi fakta",
    },
    {
      role: "Staf Redaksi & Riset",
      name: "Tim Redaksi PUBLIKUM",
      note: "Peliputan kolektif rubrik Nasional, Kapital, Kronik, Urban & Tech, dan Opini",
    },
  ] as EditorialMember[],

  cyberMediaSummary: [
    "Verifikasi & keberimbangan: setiap berita diupayakan terverifikasi dari sumber tepercaya dan berimbang.",
    "Koreksi & ralat: kekeliruan faktual diperbaiki terbuka disertai penanda waktu 'Diperbarui'.",
    "Hak Jawab: pihak yang merasa dirugikan berhak mengajukan tanggapan proporsional ke redaksi@publikum.id (ditinjau maksimal 2×24 jam kerja).",
    "Pemisahan iklan: konten komersial dan ruang mitra selalu diberi label 'Iklan' secara tegas.",
  ],

  hakJawabSteps: [
    "Kirim surel ke redaksi@publikum.id dengan subjek: Hak Jawab — [Judul Artikel].",
    "Sertakan identitas lengkap, nomor kontak aktif, tautan berita terkait, dan data/bukti pembanding.",
    "Redaksi meninjau dan memuat tanggapan proporsional paling lambat 2×24 jam kerja sejak berkas lengkap diterima.",
  ],
};

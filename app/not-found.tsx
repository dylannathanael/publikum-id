import React from "react";
import Link from "next/link";
import { PublikumMonogram } from "@/components/brand/PublikumLogo";
import { LiveArticleFallback } from "@/components/article/LiveArticleFallback";

export default function NotFound() {
  return (
    <LiveArticleFallback>
      <div className="min-h-screen flex flex-col items-center justify-center bg-surface text-ink px-6 text-center">
        <PublikumMonogram size={48} />
        <p className="mt-6 font-mono text-xs uppercase tracking-[0.14em] text-[#E11D2E] font-bold">
          GALAT 404
        </p>
        <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold tracking-[-0.02em]">
          Halaman Tidak Ditemukan
        </h1>
        <p className="mt-3 max-w-md font-editorial italic text-base text-[#52525B] dark:text-[#A1A1AA]">
          Laporan atau rubrik yang Anda cari mungkin telah dipindahkan atau belum
          diterbitkan oleh meja redaksi.
        </p>
        <Link
          href="/"
          className="mt-7 bg-[#0B0B0D] dark:bg-white px-6 py-3 font-sans text-xs font-extrabold uppercase tracking-[0.1em] text-white dark:text-[#0B0B0D] hover:bg-[#E11D2E] dark:hover:bg-[#E11D2E] dark:hover:text-white transition-colors"
        >
          Kembali ke Beranda PUBLIKUM
        </Link>
      </div>
    </LiveArticleFallback>
  );
}

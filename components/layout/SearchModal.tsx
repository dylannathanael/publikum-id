"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search, X } from "lucide-react";
import { ArticleSummary, RUBRICS } from "@/lib/types";
import { formatShortTime } from "@/lib/utils";

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  articles: ArticleSummary[];
}

export function SearchModal({ open, onClose, articles }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const [selectedRubric, setSelectedRubric] = useState<string>("ALL");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      const timer = setTimeout(() => inputRef.current?.focus(), 30);
      document.body.style.overflow = "hidden";
      return () => {
        clearTimeout(timer);
        document.body.style.overflow = "";
      };
    }
    document.body.style.overflow = "";
    return undefined;
  }, [open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((art) => {
      if (selectedRubric !== "ALL" && art.rubric !== selectedRubric) {
        return false;
      }
      if (!q) return true;
      return (
        art.title.toLowerCase().includes(q) ||
        art.deck.toLowerCase().includes(q) ||
        art.rubric.toLowerCase().includes(q) ||
        art.tags.some((t) => t.toLowerCase().includes(q)) ||
        art.author_name.toLowerCase().includes(q)
      );
    });
  }, [articles, query, selectedRubric]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#0B0B0D]/75 px-4 pt-[10vh]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Pencarian Artikel PUBLIKUM"
    >
      <div
        className="w-full max-w-2xl border border-[#27272A] bg-white dark:bg-[#0B0B0D] text-[#0B0B0D] dark:text-[#F8F8F6] rounded-[2px] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Header */}
        <div className="flex items-center gap-3 border-b border-[#E4E4E7] dark:border-[#27272A] px-5 py-4">
          <Search className="h-4 w-4 text-[#E11D2E] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari berita, topik, tag, atau nama penulis..."
            className="w-full bg-transparent text-base font-sans placeholder:text-[#52525B] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="text-xs uppercase tracking-wider text-[#52525B] hover:text-[#0B0B0D] dark:hover:text-white px-1.5"
            >
              Hapus
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pencarian"
            className="border border-[#E4E4E7] dark:border-[#27272A] p-1 text-[#52525B] hover:text-[#0B0B0D] dark:hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Rubric Quick Filter */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar border-b border-[#E4E4E7] dark:border-[#27272A] bg-[#F4F4F0] dark:bg-[#141418] px-5 py-2.5">
          <button
            type="button"
            onClick={() => setSelectedRubric("ALL")}
            className={`px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.08em] transition-colors ${
              selectedRubric === "ALL"
                ? "bg-[#0B0B0D] text-white dark:bg-white dark:text-[#0B0B0D]"
                : "text-[#52525B] hover:text-[#0B0B0D] dark:hover:text-white"
            }`}
          >
            Semua
          </button>
          {RUBRICS.map((r) => (
            <button
              key={r.slug}
              type="button"
              onClick={() => setSelectedRubric(r.name)}
              className={`px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.08em] whitespace-nowrap transition-colors ${
                selectedRubric === r.name
                  ? "bg-[#E11D2E] text-white"
                  : "text-[#52525B] hover:text-[#0B0B0D] dark:hover:text-white"
              }`}
            >
              {r.name}
            </button>
          ))}
        </div>

        {/* Results */}
        <div className="max-h-[58vh] overflow-y-auto dark:[color-scheme:dark] divide-y divide-[#E4E4E7] dark:divide-[#27272A]">
          {results.length === 0 ? (
            <div className="px-5 py-12 text-center">
              <p className="font-display text-base font-bold">
                Tidak ditemukan artikel untuk &ldquo;{query}&rdquo;
              </p>
              <p className="mt-1 text-sm text-[#52525B]">
                Coba kata kunci lain seperti subsidi, pajak, AI, atau kronik.
              </p>
            </div>
          ) : (
            results.slice(0, 8).map((art) => (
              <Link
                key={art.id}
                href={`/berita/${art.slug}`}
                onClick={onClose}
                className="group flex items-start justify-between gap-4 px-5 py-4 hover:bg-[#F4F4F0] dark:hover:bg-[#141418] transition-colors"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em]">
                    <span className="text-[#E11D2E]">{art.rubric}</span>
                    <span className="text-[#52525B]">•</span>
                    <span className="text-[#52525B]">
                      {formatShortTime(art.published_at)}
                    </span>
                  </div>
                  <h4 className="mt-1 font-display text-[15px] font-bold leading-snug tracking-[-0.02em] group-hover:text-[#E11D2E] transition-colors">
                    {art.title}
                  </h4>
                  <p className="mt-1 line-clamp-1 font-editorial text-sm italic text-[#52525B] dark:text-[#A1A1AA]">
                    {art.deck}
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#52525B] group-hover:text-[#E11D2E] mt-1" />
              </Link>
            ))
          )}
        </div>

        {/* Footer Hints */}
        <div className="flex items-center justify-between border-t border-[#E4E4E7] dark:border-[#27272A] bg-[#F4F4F0] dark:bg-[#141418] px-5 py-2.5 text-xs text-[#52525B]">
          <span>Menampilkan {results.length} laporan terpublikasi</span>
          <span className="hidden sm:inline font-mono">ESC untuk tutup</span>
        </div>
      </div>
    </div>
  );
}

"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  CheckCircle2,
  Edit3,
  ExternalLink,
  Flame,
  Image as ImageIcon,
  Plus,
  RotateCcw,
  Search,
  Send,
  Star,
} from "lucide-react";
import { Article, Profile } from "@/lib/types";
import { formatArticleDate, getRoleLabel, getStatusLabel } from "@/lib/utils";
import { InstagramCardModal } from "./InstagramCardModal";

interface DashboardClientProps {
  initialArticles: Article[];
  currentUser: Profile;
}

type QueueTab = "all" | "my_drafts" | "in_review" | "published";

export function DashboardClient({
  initialArticles,
  currentUser,
}: DashboardClientProps) {
  const [articles, setArticles] = useState<Article[]>(initialArticles);
  const [activeTab, setActiveTab] = useState<QueueTab>("all");
  const [query, setQuery] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{
    type: "error" | "success";
    message: string;
  } | null>(null);
  const [igArticle, setIgArticle] = useState<Article | null>(null);

  const isEditorOrPemred =
    currentUser.role === "editor" || currentUser.role === "pemred";

  const counts = useMemo(
    () => ({
      all: articles.length,
      my_drafts: articles.filter(
        (a) => a.status === "draft" && a.author_id === currentUser.id
      ).length,
      in_review: articles.filter((a) => a.status === "in_review").length,
      published: articles.filter((a) => a.status === "published").length,
    }),
    [articles, currentUser.id]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((art) => {
      if (
        activeTab === "my_drafts" &&
        !(art.status === "draft" && art.author_id === currentUser.id)
      ) {
        return false;
      }
      if (activeTab === "in_review" && art.status !== "in_review") return false;
      if (activeTab === "published" && art.status !== "published") return false;

      if (!q) return true;
      return (
        art.title.toLowerCase().includes(q) ||
        art.rubric.toLowerCase().includes(q) ||
        art.author.full_name.toLowerCase().includes(q) ||
        art.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [articles, activeTab, query, currentUser.id]);

  const patchArticle = async (
    id: string,
    payload: {
      status?: Article["status"];
      is_breaking?: boolean;
      is_featured?: boolean;
    },
    successMsg: string
  ) => {
    setBusyId(id);
    setFeedback(null);
    try {
      const res = await fetch(`/api/cms/articles/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback({
          type: "error",
          message: data.error || "Gagal memperbarui artikel.",
        });
        return;
      }

      setArticles((prev) =>
        prev.map((item) => {
          if (item.id === id) return data.article as Article;
          if (payload.is_breaking === true) {
            return { ...item, is_breaking: false };
          }
          return item;
        })
      );
      setFeedback({ type: "success", message: successMsg });
    } catch {
      setFeedback({ type: "error", message: "Terjadi kesalahan jaringan." });
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#0B0B0D] dark:border-white">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#E11D2E] font-semibold">
            Meja Redaksi • {getRoleLabel(currentUser.role)}
          </span>
          <h1 className="mt-1 font-display text-3xl font-extrabold tracking-[-0.03em]">
            Antrean &amp; Arsip Berita
          </h1>
        </div>
        <Link
          href="/redaksi/tulis"
          className="inline-flex items-center justify-center gap-2 bg-[#E11D2E] px-5 py-3 font-display text-xs font-extrabold uppercase tracking-[0.1em] text-white hover:bg-[#0B0B0D] dark:hover:bg-white dark:hover:text-[#0B0B0D] transition-colors"
        >
          <Plus className="h-4 w-4" />
          Tulis Berita Baru
        </Link>
      </div>

      {/* Architectural Overview Stats Strip */}
      <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 border border-[#E4E4E7] dark:border-[#27272A] bg-[#F4F4F0] dark:bg-[#141418] divide-y sm:divide-y-0 divide-x divide-[#E4E4E7] dark:divide-[#27272A]">
        <div className="px-5 py-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#52525B] dark:text-[#A1A1AA]">
            Total Naskah
          </span>
          <p className="mt-1 font-display text-2xl font-extrabold">{counts.all}</p>
        </div>
        <div className="px-5 py-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#52525B] dark:text-[#A1A1AA]">
            Menunggu Review
          </span>
          <p className="mt-1 font-display text-2xl font-extrabold text-[#E11D2E]">
            {counts.in_review}
          </p>
        </div>
        <div className="px-5 py-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#52525B] dark:text-[#A1A1AA]">
            Draft Saya
          </span>
          <p className="mt-1 font-display text-2xl font-extrabold">
            {counts.my_drafts}
          </p>
        </div>
        <div className="px-5 py-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#52525B] dark:text-[#A1A1AA]">
            Terbit di Publik
          </span>
          <p className="mt-1 font-display text-2xl font-extrabold">
            {counts.published}
          </p>
        </div>
      </div>

      {/* Feedback Banner */}
      {feedback && (
        <div
          className={`mt-5 flex items-center justify-between gap-3 border px-4 py-3 text-xs font-medium ${
            feedback.type === "error"
              ? "border-[#E11D2E] bg-[#E11D2E]/10 text-[#E11D2E]"
              : "border-[#0B0B0D] dark:border-white bg-[#F4F4F0] dark:bg-[#141418]"
          }`}
        >
          <span className="inline-flex items-center gap-2">
            {feedback.type === "error" ? (
              <AlertCircle className="h-4 w-4 shrink-0" />
            ) : (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E11D2E]" />
            )}
            {feedback.message}
          </span>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            className="font-mono uppercase text-[10px] underline"
          >
            Tutup
          </button>
        </div>
      )}

      {/* Filter Tabs & Search */}
      <div className="mt-6 flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#E4E4E7] dark:border-[#27272A]">
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: "all", label: `Semua (${counts.all})` },
              { id: "my_drafts", label: `Draft Saya (${counts.my_drafts})` },
              { id: "in_review", label: `Menunggu Review (${counts.in_review})` },
              { id: "published", label: `Terbit (${counts.published})` },
            ] as { id: QueueTab; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-2 font-display text-xs font-bold uppercase tracking-[0.06em] transition-colors ${
                activeTab === tab.id
                  ? "bg-[#0B0B0D] text-white dark:bg-white dark:text-[#0B0B0D]"
                  : "border border-[#E4E4E7] dark:border-[#27272A] text-[#52525B] dark:text-[#A1A1AA] hover:text-[#0B0B0D] dark:hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="h-4 w-4 text-[#52525B] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari judul, rubrik, wartawan..."
            className="w-full border border-[#E4E4E7] dark:border-[#27272A] bg-transparent pl-9 pr-3 py-2 text-xs focus:border-[#0B0B0D] dark:focus:border-white focus:outline-none"
          />
        </div>
      </div>

      {/* Article Queue Table / List */}
      <div className="divide-y divide-[#E4E4E7] dark:divide-[#27272A] border-b border-[#E4E4E7] dark:border-[#27272A]">
        {filtered.length === 0 ? (
          <div className="py-16 text-center text-sm text-[#52525B] dark:text-[#A1A1AA]">
            Tidak ada artikel pada filter ini.
          </div>
        ) : (
          filtered.map((art) => {
            const isBusy = busyId === art.id;
            const canEdit =
              isEditorOrPemred ||
              (art.author_id === currentUser.id && art.status !== "published");

            return (
              <div
                key={art.id}
                className="py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-[#F4F4F0]/60 dark:hover:bg-[#141418]/60 px-2 transition-colors"
              >
                {/* Left: Metadata & Title */}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono uppercase tracking-[0.08em]">
                    <span
                      className={`px-2 py-0.5 font-display font-extrabold ${
                        art.status === "published"
                          ? "bg-[#0B0B0D] text-white dark:bg-white dark:text-[#0B0B0D]"
                          : art.status === "in_review"
                            ? "bg-[#E11D2E] text-white"
                            : "border border-[#E4E4E7] dark:border-[#27272A] text-[#52525B] dark:text-[#A1A1AA]"
                      }`}
                    >
                      {getStatusLabel(art.status)}
                    </span>
                    <span className="font-display font-bold text-[#E11D2E]">
                      {art.rubric}
                    </span>
                    {art.is_breaking && (
                      <span className="inline-flex items-center gap-1 border border-[#E11D2E] px-1.5 py-0.5 text-[#E11D2E] font-bold">
                        <Flame className="h-3 w-3" />
                        BREAKING
                      </span>
                    )}
                    {art.is_featured && (
                      <span className="inline-flex items-center gap-1 border border-[#0B0B0D] dark:border-white px-1.5 py-0.5 font-bold">
                        <Star className="h-3 w-3" />
                        HEADLINE UTAMA
                      </span>
                    )}
                    {!art.cover_image_credit?.trim() && (
                      <span className="text-[#E11D2E] font-semibold">
                        • Kredit Foto Kosong
                      </span>
                    )}
                  </div>

                  <div className="mt-2 flex items-start gap-3">
                    <Link
                      href={`/redaksi/edit/${art.id}`}
                      className="font-display text-base sm:text-lg font-extrabold leading-snug tracking-[-0.02em] hover:text-[#E11D2E] transition-colors"
                    >
                      {art.title}
                    </Link>
                  </div>

                  <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#52525B] dark:text-[#A1A1AA]">
                    <span>
                      Penulis:{" "}
                      <strong className="text-ink font-semibold">
                        {art.author.full_name}
                      </strong>
                    </span>
                    <span>•</span>
                    <span className="font-mono text-[11px]">
                      {art.published_at
                        ? `Terbit ${formatArticleDate(art.published_at)}`
                        : `Diperbarui ${formatArticleDate(art.updated_at)}`}
                    </span>
                  </div>
                </div>

                {/* Right: Role-Aware Action Bar */}
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {canEdit && (
                    <Link
                      href={`/redaksi/edit/${art.id}`}
                      className="inline-flex items-center gap-1.5 border border-[#E4E4E7] dark:border-[#27272A] px-3 py-1.5 font-display text-[11px] font-bold uppercase tracking-[0.06em] hover:border-[#0B0B0D] dark:hover:border-white"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                      Sunting
                    </Link>
                  )}

                  {/* Wartawan submit to Editor */}
                  {!isEditorOrPemred &&
                    art.author_id === currentUser.id &&
                    art.status === "draft" && (
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() =>
                          patchArticle(
                            art.id,
                            { status: "in_review" },
                            "Artikel dikirim ke meja Editor untuk peninjauan."
                          )
                        }
                        className="inline-flex items-center gap-1.5 bg-[#E11D2E] px-3 py-1.5 font-display text-[11px] font-bold uppercase tracking-[0.06em] text-white hover:bg-[#0B0B0D]"
                      >
                        <Send className="h-3.5 w-3.5" />
                        Kirim ke Editor
                      </button>
                    )}

                  {/* Editor & Pemred controls */}
                  {isEditorOrPemred && art.status !== "published" && (
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() =>
                        patchArticle(
                          art.id,
                          { status: "published" },
                          "Artikel berhasil diterbitkan ke situs publik."
                        )
                      }
                      className="inline-flex items-center gap-1.5 bg-[#E11D2E] px-3 py-1.5 font-display text-[11px] font-extrabold uppercase tracking-[0.06em] text-white hover:bg-[#0B0B0D] disabled:opacity-50"
                    >
                      Terbitkan Sekarang
                    </button>
                  )}

                  {isEditorOrPemred && art.status !== "draft" && (
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() =>
                        patchArticle(
                          art.id,
                          { status: "draft" },
                          "Artikel dikembalikan ke status Draft."
                        )
                      }
                      className="inline-flex items-center gap-1.5 border border-[#E4E4E7] dark:border-[#27272A] px-2.5 py-1.5 font-display text-[11px] font-bold uppercase tracking-[0.05em] text-[#52525B] hover:border-[#0B0B0D] dark:hover:border-white hover:text-ink"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Ke Draft
                    </button>
                  )}

                  {isEditorOrPemred && art.status === "published" && (
                    <>
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() =>
                          patchArticle(
                            art.id,
                            { is_breaking: !art.is_breaking },
                            !art.is_breaking
                              ? "Dipasang sebagai Breaking Flash di bilah atas."
                              : "Status Breaking dicabut."
                          )
                        }
                        title="Toggle Breaking Ticker"
                        className={`inline-flex items-center gap-1 border px-2.5 py-1.5 font-mono text-[10px] font-bold uppercase ${
                          art.is_breaking
                            ? "border-[#E11D2E] bg-[#E11D2E] text-white"
                            : "border-[#E4E4E7] dark:border-[#27272A] text-[#52525B] hover:border-[#E11D2E]"
                        }`}
                      >
                        <Flame className="h-3 w-3" />
                        Breaking
                      </button>

                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() =>
                          patchArticle(
                            art.id,
                            { is_featured: !art.is_featured },
                            !art.is_featured
                              ? "Dipasang sebagai Headline Utama beranda."
                              : "Status Headline Utama dicabut."
                          )
                        }
                        title="Toggle Headline Utama"
                        className={`inline-flex items-center gap-1 border px-2.5 py-1.5 font-mono text-[10px] font-bold uppercase ${
                          art.is_featured
                            ? "border-[#0B0B0D] bg-[#0B0B0D] text-white dark:border-white dark:bg-white dark:text-[#0B0B0D]"
                            : "border-[#E4E4E7] dark:border-[#27272A] text-[#52525B] hover:border-[#0B0B0D]"
                        }`}
                      >
                        <Star className="h-3 w-3" />
                        Headline
                      </button>
                    </>
                  )}

                  {/* 1-Click Instagram Card Exporter */}
                  <button
                    type="button"
                    onClick={() => setIgArticle(art)}
                    className="inline-flex items-center gap-1.5 border border-[#0B0B0D] dark:border-white px-3 py-1.5 font-display text-[11px] font-bold uppercase tracking-[0.06em] hover:bg-[#0B0B0D] hover:text-white dark:hover:bg-white dark:hover:text-[#0B0B0D] transition-colors"
                  >
                    <ImageIcon className="h-3.5 w-3.5 text-[#E11D2E]" />
                    Kartu IG
                  </button>

                  {art.status === "published" && (
                    <Link
                      href={`/berita/${art.slug}`}
                      target="_blank"
                      title="Buka halaman publik"
                      className="border border-[#E4E4E7] dark:border-[#27272A] p-1.5 text-[#52525B] hover:text-[#E11D2E]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* 1-Click Instagram 1080x1350 Card Exporter Modal */}
      <InstagramCardModal
        article={igArticle}
        open={Boolean(igArticle)}
        onClose={() => setIgArticle(null)}
      />
    </div>
  );
}

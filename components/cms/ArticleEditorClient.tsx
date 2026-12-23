"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Bold,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Eye,
  Flame,
  Heading2,
  Heading3,
  Image as ImageIcon,
  Italic,
  List,
  Plus,
  Quote,
  Save,
  Send,
  Star,
  Trash2,
  UploadCloud,
  X,
} from "lucide-react";
import {
  Article,
  ArticleStatus,
  Profile,
  RUBRICS,
  RubricName,
  TimelineEvent,
} from "@/lib/types";
import { estimateReadingTime, slugify } from "@/lib/utils";
import { compressEditorialImage, formatBytes } from "@/lib/image-compress";
import { MarkdownRenderer } from "@/components/article/MarkdownRenderer";
import { KronikTimeline } from "@/components/article/KronikTimeline";
import { SmartBrevityBox } from "@/components/article/ArticleInteractions";
import { InstagramCardModal } from "./InstagramCardModal";

interface ArticleEditorClientProps {
  initialArticle?: Article | null;
  currentUser: Profile;
}

export function ArticleEditorClient({
  initialArticle,
  currentUser,
}: ArticleEditorClientProps) {
  const router = useRouter();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const isEditorOrPemred =
    currentUser.role === "editor" || currentUser.role === "pemred";

  const [articleId, setArticleId] = useState<string | undefined>(
    initialArticle?.id
  );
  const [title, setTitle] = useState(initialArticle?.title || "");
  const [slug, setSlug] = useState(initialArticle?.slug || "");
  const [slugLocked, setSlugLocked] = useState(Boolean(initialArticle?.slug));
  const [deck, setDeck] = useState(initialArticle?.deck || "");
  const [rubric, setRubric] = useState<RubricName>(
    initialArticle?.rubric || "NASIONAL"
  );
  const [status, setStatus] = useState<ArticleStatus>(
    initialArticle?.status || "draft"
  );
  const [isBreaking, setIsBreaking] = useState(
    Boolean(initialArticle?.is_breaking)
  );
  const [isFeatured, setIsFeatured] = useState(
    Boolean(initialArticle?.is_featured)
  );
  const [coverUrl, setCoverUrl] = useState(
    initialArticle?.cover_image_url || ""
  );
  const [coverCaption, setCoverCaption] = useState(
    initialArticle?.cover_image_caption || ""
  );
  const [coverCredit, setCoverCredit] = useState(
    initialArticle?.cover_image_credit || ""
  );
  const [summaryPoints, setSummaryPoints] = useState<[string, string, string]>([
    initialArticle?.summary_points?.[0] || "",
    initialArticle?.summary_points?.[1] || "",
    initialArticle?.summary_points?.[2] || "",
  ]);
  const [summaryOpen, setSummaryOpen] = useState(true);
  const [timelineEvents, setTimelineEvents] = useState<TimelineEvent[]>(
    initialArticle?.timeline_events && initialArticle.timeline_events.length > 0
      ? initialArticle.timeline_events
      : [
          {
            date: "Hari 1",
            title: "Awal Peristiwa",
            description: "",
          },
        ]
  );
  const [content, setContent] = useState(
    initialArticle?.content_markdown || ""
  );
  const [tags, setTags] = useState<string[]>(initialArticle?.tags || []);
  const [tagInput, setTagInput] = useState("");

  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [igOpen, setIgOpen] = useState(false);
  const [justPublished, setJustPublished] = useState(false);
  const [message, setMessage] = useState<{
    type: "error" | "success";
    text: string;
  } | null>(null);

  const readingTime = useMemo(() => estimateReadingTime(content), [content]);
  const wordCount = useMemo(() => {
    const trimmed = content.trim();
    return trimmed ? trimmed.split(/\s+/).length : 0;
  }, [content]);

  const creditMissing = !coverCredit.trim();

  const handleTitleChange = (nextTitle: string) => {
    setTitle(nextTitle);
    if (!slugLocked) {
      setSlug(slugify(nextTitle));
    }
  };

  // Markdown formatting helper
  const insertMarkdown = (
    prefix: string,
    suffix = "",
    placeholder = "teks"
  ) => {
    const el = textareaRef.current;
    if (!el) return;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const selected = content.slice(start, end) || placeholder;
    const updated =
      content.slice(0, start) + prefix + selected + suffix + content.slice(end);
    setContent(updated);
    requestAnimationFrame(() => {
      el.focus();
      const cursorPos = start + prefix.length + selected.length + suffix.length;
      el.setSelectionRange(cursorPos, cursorPos);
    });
  };

  const handleEmbedImage = () => {
    const url = window.prompt(
      "Masukkan URL gambar editorial (HTTPS):",
      "https://images.unsplash.com/photo-1555899434-94d1368aa7af?auto=format&fit=crop&w=1200&q=85"
    );
    if (!url) return;
    const caption =
      window.prompt(
        "Masukkan keterangan foto & kredit (mis. Suasana sidang. Foto: PUBLIKUM):",
        "Dokumentasi lapangan. Foto: PUBLIKUM"
      ) || "Dokumentasi Redaksi";
    insertMarkdown(`\n\n![${caption}](${url})\n\n`, "", "");
  };

  const handleFileUpload = async (file: File) => {
    setUploading(true);
    setMessage(null);
    try {
      const compressed = await compressEditorialImage(file, {
        maxWidth: 1600,
        quality: 0.82,
      });

      const fd = new FormData();
      fd.append("file", compressed.file);
      const res = await fetch("/api/cms/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) {
        setMessage({
          type: "error",
          text: data.error || "Gagal mengunggah foto.",
        });
        return;
      }
      setCoverUrl(data.url);
      const compressionNote =
        compressed.savingsPercent > 0
          ? ` Dikompres otomatis (${formatBytes(compressed.originalBytes)} → ${formatBytes(compressed.compressedBytes)}, hemat ${compressed.savingsPercent}%).`
          : ` Ukuran optimal (${formatBytes(compressed.compressedBytes)}).`;
      setMessage({
        type: "success",
        text:
          (data.storage === "supabase"
            ? "Foto diunggah ke Supabase Storage (news-media)."
            : "Foto dimuat ke pratinjau redaksi (Mode Demo).") + compressionNote,
      });
    } catch {
      setMessage({ type: "error", text: "Gagal mengunggah berkas foto." });
    } finally {
      setUploading(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) handleFileUpload(file);
  };

  const addTag = () => {
    const cleaned = tagInput.trim().replace(/^#/, "");
    if (!cleaned || tags.includes(cleaned)) {
      setTagInput("");
      return;
    }
    setTags([...tags, cleaned]);
    setTagInput("");
  };

  // Timeline KRONIK Builder helpers
  const updateTimelineNode = (
    idx: number,
    field: keyof TimelineEvent,
    value: string
  ) => {
    setTimelineEvents((prev) =>
      prev.map((ev, i) => (i === idx ? { ...ev, [field]: value } : ev))
    );
  };

  const addTimelineNode = () => {
    setTimelineEvents((prev) => [
      ...prev,
      { date: "", title: "", description: "" },
    ]);
  };

  const moveTimelineNode = (idx: number, direction: -1 | 1) => {
    const target = idx + direction;
    if (target < 0 || target >= timelineEvents.length) return;
    const copy = [...timelineEvents];
    [copy[idx], copy[target]] = [copy[target], copy[idx]];
    setTimelineEvents(copy);
  };

  const removeTimelineNode = (idx: number) => {
    setTimelineEvents((prev) => prev.filter((_, i) => i !== idx));
  };

  const saveArticle = async (targetStatus: ArticleStatus) => {
    setMessage(null);
    setJustPublished(false);

    if (!title.trim()) {
      setMessage({ type: "error", text: "Judul berita wajib diisi." });
      return;
    }

    if (targetStatus === "published" && creditMissing) {
      setMessage({
        type: "error",
        text: "Publikasi diblokir: Kolom wajib 'Kredit Foto' pada bilah kanan belum diisi.",
      });
      return;
    }

    setSaving(true);
    try {
      const res = await fetch("/api/cms/articles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: articleId,
          title,
          slug: slug || slugify(title),
          deck,
          rubric,
          status: targetStatus,
          is_breaking: isBreaking,
          is_featured: isFeatured,
          cover_image_url: coverUrl,
          cover_image_caption: coverCaption,
          cover_image_credit: coverCredit,
          summary_points: summaryPoints,
          timeline_events:
            rubric === "KRONIK"
              ? timelineEvents.filter((ev) => ev.date.trim() || ev.title.trim())
              : [],
          content_markdown: content,
          tags,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setMessage({
          type: "error",
          text: data.error || "Gagal menyimpan artikel.",
        });
        return;
      }

      const saved = data.article as Article;
      setArticleId(saved.id);
      setSlug(saved.slug);
      setSlugLocked(true);
      setStatus(saved.status);

      if (targetStatus === "published") {
        setJustPublished(true);
        setMessage({
          type: "success",
          text: "Artikel resmi diterbitkan ke publik! Anda dapat langsung mengekspor Kartu IG (1080×1350).",
        });
      } else if (targetStatus === "in_review") {
        setMessage({
          type: "success",
          text: "Naskah dikirim ke antrean Review Editor.",
        });
      } else {
        setMessage({ type: "success", text: "Draft tersimpan." });
      }

      if (!initialArticle?.id && saved.id) {
        router.replace(`/redaksi/edit/${saved.id}`);
      }
    } catch {
      setMessage({ type: "error", text: "Terjadi kesalahan saat menyimpan." });
    } finally {
      setSaving(false);
    }
  };

  const draftPreviewObj = {
    slug: slug || slugify(title) || "pratinjau",
    title: title || "Judul Berita",
    deck,
    rubric,
    cover_image_url: coverUrl,
    cover_image_credit: coverCredit,
    content_markdown: content,
    tags,
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-6">
      {/* Sticky Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#E4E4E7] dark:border-[#27272A]">
        <div className="flex items-center gap-3">
          <Link
            href="/redaksi"
            className="inline-flex items-center gap-1.5 border border-[#E4E4E7] dark:border-[#27272A] px-3 py-1.5 font-mono text-[11px] uppercase hover:border-[#0B0B0D] dark:hover:border-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Antrean
          </Link>
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA]">
            Status:{" "}
            <strong className="text-[#E11D2E]">{status.toUpperCase()}</strong>
          </span>
          <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[11px] text-[#52525B] dark:text-[#A1A1AA]">
            <Clock className="h-3.5 w-3.5 text-[#E11D2E]" />
            {wordCount} kata • {readingTime} mnt baca
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setPreviewOpen(true)}
            className="inline-flex items-center gap-1.5 border border-[#E4E4E7] dark:border-[#27272A] px-3.5 py-2 font-display text-xs font-bold uppercase tracking-[0.06em] hover:border-[#0B0B0D] dark:hover:border-white"
          >
            <Eye className="h-3.5 w-3.5" />
            Live Preview
          </button>

          <button
            type="button"
            onClick={() => setIgOpen(true)}
            className="inline-flex items-center gap-1.5 border border-[#0B0B0D] dark:border-white px-3.5 py-2 font-display text-xs font-bold uppercase tracking-[0.06em] hover:bg-[#0B0B0D] hover:text-white dark:hover:bg-white dark:hover:text-[#0B0B0D]"
          >
            <ImageIcon className="h-3.5 w-3.5 text-[#E11D2E]" />
            Kartu IG
          </button>

          <button
            type="button"
            disabled={saving}
            onClick={() => saveArticle("draft")}
            className="inline-flex items-center gap-1.5 border border-[#E4E4E7] dark:border-[#27272A] px-3.5 py-2 font-display text-xs font-bold uppercase tracking-[0.06em] hover:border-[#0B0B0D] dark:hover:border-white disabled:opacity-50"
          >
            <Save className="h-3.5 w-3.5" />
            Simpan Draft
          </button>

          {!isEditorOrPemred ? (
            <button
              type="button"
              disabled={saving}
              onClick={() => saveArticle("in_review")}
              className="inline-flex items-center gap-1.5 bg-[#E11D2E] px-4 py-2 font-display text-xs font-extrabold uppercase tracking-[0.08em] text-white hover:bg-[#0B0B0D] disabled:opacity-50"
            >
              <Send className="h-3.5 w-3.5" />
              Kirim ke Editor
            </button>
          ) : (
            <button
              type="button"
              disabled={saving || creditMissing}
              title={
                creditMissing
                  ? "Isi Kredit Foto terlebih dahulu di bilah kanan"
                  : "Terbitkan artikel ke halaman publik"
              }
              onClick={() => saveArticle("published")}
              className="inline-flex items-center gap-1.5 bg-[#E11D2E] px-4 py-2 font-display text-xs font-extrabold uppercase tracking-[0.08em] text-white hover:bg-[#0B0B0D] dark:hover:bg-white dark:hover:text-[#0B0B0D] disabled:opacity-45 disabled:cursor-not-allowed transition-colors"
            >
              {saving ? "Menyimpan..." : "Terbitkan Sekarang"}
            </button>
          )}
        </div>
      </div>

      {/* Feedback & Post-Publish IG Card CTA */}
      {message && (
        <div
          className={`mt-4 flex flex-wrap items-center justify-between gap-3 border px-4 py-3 text-xs font-medium ${
            message.type === "error"
              ? "border-[#E11D2E] bg-[#E11D2E]/10 text-[#E11D2E]"
              : "border-[#0B0B0D] dark:border-white bg-[#F4F4F0] dark:bg-[#141418]"
          }`}
        >
          <span className="inline-flex items-center gap-2">
            {message.type === "error" ? (
              <AlertTriangle className="h-4 w-4 shrink-0" />
            ) : (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E11D2E]" />
            )}
            {message.text}
          </span>
          {justPublished && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIgOpen(true)}
                className="bg-[#E11D2E] px-3 py-1.5 font-display text-[11px] font-extrabold uppercase tracking-[0.06em] text-white"
              >
                Buat Kartu IG (1080×1350)
              </button>
              <Link
                href={`/berita/${slug}`}
                target="_blank"
                className="border border-current px-3 py-1.5 font-display text-[11px] font-bold uppercase"
              >
                Buka Berita Live →
              </Link>
            </div>
          )}
        </div>
      )}

      {/* Main 2-Column Editorial Workspace */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* LEFT MAIN WRITING CANVAS (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          {/* Rubric Selector */}
          <div className="flex flex-wrap items-center gap-1.5">
            {RUBRICS.map((r) => (
              <button
                key={r.slug}
                type="button"
                onClick={() => setRubric(r.name)}
                className={`px-3 py-1.5 font-display text-[11px] font-extrabold uppercase tracking-[0.08em] transition-colors ${
                  rubric === r.name
                    ? "bg-[#E11D2E] text-white"
                    : "border border-[#E4E4E7] dark:border-[#27272A] text-[#52525B] dark:text-[#A1A1AA] hover:border-[#0B0B0D] dark:hover:border-white"
                }`}
              >
                {r.name}
              </button>
            ))}
          </div>

          {/* Title & Newsreader Deck */}
          <div className="space-y-4 border-b border-[#E4E4E7] dark:border-[#27272A] pb-6">
            <textarea
              rows={2}
              value={title}
              onChange={(e) => handleTitleChange(e.target.value)}
              placeholder="Tulis tajuk utama yang tajam, faktual, dan bebas clickbait..."
              className="w-full resize-none bg-transparent font-display text-2xl sm:text-4xl font-extrabold leading-[1.12] tracking-[-0.03em] placeholder:text-[#A1A1AA] dark:placeholder:text-[#52525B] focus:outline-none"
            />
            <textarea
              rows={2}
              value={deck}
              onChange={(e) => setDeck(e.target.value)}
              placeholder="Tulis teras ringkas (deck) dalam Newsreader italic yang merangkum urgensi laporan..."
              className="w-full resize-none bg-transparent font-editorial italic text-lg sm:text-xl leading-snug text-[#52525B] dark:text-[#A1A1AA] placeholder:text-[#A1A1AA] dark:placeholder:text-[#52525B] focus:outline-none"
            />
          </div>

          {/* Collapsible "Intinya dalam 30 Detik" 3-Bullet Builder */}
          <section className="border border-[#E4E4E7] dark:border-[#27272A] border-l-[3px] border-l-[#E11D2E] bg-[#F4F4F0] dark:bg-[#141418]">
            <button
              type="button"
              onClick={() => setSummaryOpen((prev) => !prev)}
              className="flex w-full items-center justify-between px-4 py-3 text-left"
            >
              <span className="font-display text-xs font-extrabold uppercase tracking-[0.12em]">
                Intinya dalam 30 Detik (3 Poin Smart Brevity)
              </span>
              {summaryOpen ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </button>

            {summaryOpen && (
              <div className="border-t border-[#E4E4E7] dark:border-[#27272A] p-4 space-y-2.5">
                {summaryPoints.map((pt, idx) => (
                  <div key={idx} className="flex items-center gap-2.5">
                    <span className="font-mono text-xs font-bold text-[#E11D2E] shrink-0">
                      0{idx + 1}
                    </span>
                    <input
                      type="text"
                      value={pt}
                      onChange={(e) => {
                        const copy = [...summaryPoints] as [
                          string,
                          string,
                          string,
                        ];
                        copy[idx] = e.target.value;
                        setSummaryPoints(copy);
                      }}
                      placeholder={`Poin ringkasan ${idx + 1}...`}
                      className="w-full border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#0B0B0D] px-3 py-2 text-sm focus:border-[#0B0B0D] dark:focus:border-white focus:outline-none"
                    />
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Dynamic "Timeline KRONIK Builder" (auto-appears when rubric === 'KRONIK') */}
          {rubric === "KRONIK" && (
            <section className="border border-[#27272A] bg-[#0B0B0D] text-white p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#27272A]">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#E11D2E] font-bold">
                    KHUSUS RUBRIK KRONIK
                  </span>
                  <h2 className="font-display text-base font-extrabold">
                    Timeline KRONIK Builder ({timelineEvents.length} Titik)
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={addTimelineNode}
                  className="inline-flex items-center gap-1.5 bg-[#E11D2E] px-3 py-1.5 font-display text-[11px] font-extrabold uppercase tracking-[0.06em] text-white hover:bg-white hover:text-[#0B0B0D] transition-colors"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Tambah Titik Kronik
                </button>
              </div>

              <div className="space-y-3">
                {timelineEvents.map((ev, idx) => (
                  <div
                    key={idx}
                    className="border border-[#27272A] bg-[#141418] p-4 space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] text-[#E11D2E] font-bold">
                        TITIK #{idx + 1}
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => moveTimelineNode(idx, -1)}
                          disabled={idx === 0}
                          aria-label="Geser ke atas"
                          className="border border-[#27272A] p-1 text-[#A1A1AA] hover:text-white disabled:opacity-30"
                        >
                          <ArrowUp className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveTimelineNode(idx, 1)}
                          disabled={idx === timelineEvents.length - 1}
                          aria-label="Geser ke bawah"
                          className="border border-[#27272A] p-1 text-[#A1A1AA] hover:text-white disabled:opacity-30"
                        >
                          <ArrowDown className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeTimelineNode(idx)}
                          aria-label="Hapus titik"
                          className="border border-[#27272A] p-1 text-[#A1A1AA] hover:text-[#E11D2E]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                      <input
                        type="text"
                        value={ev.date}
                        onChange={(e) =>
                          updateTimelineNode(idx, "date", e.target.value)
                        }
                        placeholder="Tanggal (mis. 14 Des 2026)"
                        className="sm:col-span-4 border border-[#27272A] bg-[#0B0B0D] px-3 py-2 font-mono text-xs text-white focus:border-[#E11D2E] focus:outline-none"
                      />
                      <input
                        type="text"
                        value={ev.title}
                        onChange={(e) =>
                          updateTimelineNode(idx, "title", e.target.value)
                        }
                        placeholder="Judul peristiwa kunci..."
                        className="sm:col-span-8 border border-[#27272A] bg-[#0B0B0D] px-3 py-2 text-xs font-bold text-white focus:border-[#E11D2E] focus:outline-none"
                      />
                    </div>
                    <textarea
                      rows={2}
                      value={ev.description}
                      onChange={(e) =>
                        updateTimelineNode(idx, "description", e.target.value)
                      }
                      placeholder="Ringkasan fakta terverifikasi pada titik waktu ini..."
                      className="w-full border border-[#27272A] bg-[#0B0B0D] px-3 py-2 text-xs text-[#D4D4D8] focus:border-[#E11D2E] focus:outline-none"
                    />
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Rich Markdown Toolbar + Narrative Canvas */}
          <div className="border border-[#E4E4E7] dark:border-[#27272A]">
            <div className="flex flex-wrap items-center gap-1 border-b border-[#E4E4E7] dark:border-[#27272A] bg-[#F4F4F0] dark:bg-[#141418] px-3 py-2">
              <button
                type="button"
                onClick={() => insertMarkdown("**", "**", "teks tebal")}
                title="Tebal (Bold)"
                className="p-1.5 hover:bg-white dark:hover:bg-[#0B0B0D]"
              >
                <Bold className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => insertMarkdown("*", "*", "teks miring")}
                title="Miring (Italic)"
                className="p-1.5 hover:bg-white dark:hover:bg-[#0B0B0D]"
              >
                <Italic className="h-4 w-4" />
              </button>
              <span className="mx-1 h-4 w-px bg-[#E4E4E7] dark:bg-[#27272A]" />
              <button
                type="button"
                onClick={() => insertMarkdown("\n\n## ", "\n\n", "Subjudul Utama")}
                title="Heading 2"
                className="p-1.5 hover:bg-white dark:hover:bg-[#0B0B0D]"
              >
                <Heading2 className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => insertMarkdown("\n\n### ", "\n\n", "Subjudul Bagian")}
                title="Heading 3"
                className="p-1.5 hover:bg-white dark:hover:bg-[#0B0B0D]"
              >
                <Heading3 className="h-4 w-4" />
              </button>
              <span className="mx-1 h-4 w-px bg-[#E4E4E7] dark:bg-[#27272A]" />
              <button
                type="button"
                onClick={() =>
                  insertMarkdown(
                    "\n\n> ",
                    "\n\n",
                    "Kutipan narasumber yang tajam dan relevan."
                  )
                }
                title="Kutipan Editorial (Blockquote)"
                className="p-1.5 hover:bg-white dark:hover:bg-[#0B0B0D]"
              >
                <Quote className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => insertMarkdown("\n- ", "", "Poin fakta penting")}
                title="Daftar Poin"
                className="p-1.5 hover:bg-white dark:hover:bg-[#0B0B0D]"
              >
                <List className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleEmbedImage}
                title="Sisipkan Foto + Keterangan"
                className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium hover:bg-white dark:hover:bg-[#0B0B0D]"
              >
                <ImageIcon className="h-4 w-4 text-[#E11D2E]" />
                <span className="hidden sm:inline">Sisipkan Foto</span>
              </button>
            </div>

            <textarea
              ref={textareaRef}
              rows={18}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Mulai menulis naskah berita dengan format Markdown... Gunakan ## untuk subjudul, > untuk kutipan Newsreader, dan - untuk daftar poin."
              className="w-full bg-white dark:bg-[#0B0B0D] p-5 font-sans text-[16px] leading-[1.78] focus:outline-none"
            />
          </div>
        </div>

        {/* RIGHT INSPECTOR SIDEBAR (4 cols) */}
        <aside className="lg:col-span-4 space-y-6">
          {/* Cover Photo Uploader + Mandatory Photo Credit */}
          <section className="border border-[#E4E4E7] dark:border-[#27272A] p-5 space-y-4">
            <h3 className="font-display text-xs font-extrabold uppercase tracking-[0.12em]">
              Foto Utama &amp; Atribusi
            </h3>

            {/* Drag & Drop Area */}
            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className="cursor-pointer border border-dashed border-[#52525B] bg-[#F4F4F0] dark:bg-[#141418] p-4 text-center hover:border-[#E11D2E] transition-colors"
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleFileUpload(file);
                }}
              />
              {coverUrl ? (
                <div className="space-y-2">
                  <img
                    src={coverUrl}
                    alt="Pratinjau foto utama"
                    className="aspect-[16/10] w-full object-cover editorial-photo border border-[#E4E4E7] dark:border-[#27272A]"
                  />
                  <p className="font-mono text-[10px] uppercase text-[#52525B] dark:text-[#A1A1AA]">
                    {uploading
                      ? "Mengunggah..."
                      : "Klik atau seret foto baru untuk mengganti"}
                  </p>
                </div>
              ) : (
                <div className="py-5 flex flex-col items-center gap-2 text-[#52525B] dark:text-[#A1A1AA]">
                  <UploadCloud className="h-6 w-6 text-[#E11D2E]" />
                  <p className="text-xs font-semibold">
                    {uploading
                      ? "Mengunggah ke news-media..."
                      : "Seret foto ke sini atau klik untuk unggah"}
                  </p>
                  <p className="text-[10px] font-mono">
                    JPG / PNG / WebP • Maks 8 MB
                  </p>
                </div>
              )}
            </div>

            {/* Direct URL Input */}
            <div>
              <label className="block font-mono text-[10px] uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA] mb-1">
                Atau URL Foto Langsung
              </label>
              <input
                type="url"
                value={coverUrl}
                onChange={(e) => setCoverUrl(e.target.value)}
                placeholder="https://images.unsplash.com/..."
                className="w-full border border-[#E4E4E7] dark:border-[#27272A] bg-transparent px-3 py-2 text-xs focus:border-[#0B0B0D] dark:focus:border-white focus:outline-none"
              />
            </div>

            {/* Caption */}
            <div>
              <label className="block font-mono text-[10px] uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA] mb-1">
                Keterangan Foto (Caption)
              </label>
              <textarea
                rows={2}
                value={coverCaption}
                onChange={(e) => setCoverCaption(e.target.value)}
                placeholder="Jelaskan konteks lokasi dan waktu foto..."
                className="w-full border border-[#E4E4E7] dark:border-[#27272A] bg-transparent px-3 py-2 text-xs focus:border-[#0B0B0D] dark:focus:border-white focus:outline-none"
              />
            </div>

            {/* Mandatory Kredit Foto Guard */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="font-mono text-[10px] font-bold uppercase tracking-[0.08em]">
                  Kredit Foto <span className="text-[#E11D2E]">* WAJIB</span>
                </label>
                {creditMissing && (
                  <span className="font-mono text-[10px] text-[#E11D2E]">
                    Memblokir Terbit
                  </span>
                )}
              </div>
              <input
                type="text"
                value={coverCredit}
                onChange={(e) => setCoverCredit(e.target.value)}
                placeholder="Mis. PUBLIKUM / Dimas Satria atau Antara Foto"
                className={`w-full border px-3 py-2 text-xs focus:outline-none ${
                  creditMissing
                    ? "border-[#E11D2E] bg-[#E11D2E]/5"
                    : "border-[#E4E4E7] dark:border-[#27272A] bg-transparent focus:border-[#0B0B0D] dark:focus:border-white"
                }`}
              />
              {creditMissing && (
                <p className="mt-1.5 text-[11px] text-[#E11D2E]">
                  Standar redaksi PUBLIKUM melarang publikasi tanpa atribusi
                  kredit foto yang jelas.
                </p>
              )}
            </div>
          </section>

          {/* Editorial Flags (Editor & Pemred only) */}
          {isEditorOrPemred && (
            <section className="border border-[#E4E4E7] dark:border-[#27272A] p-5 space-y-3">
              <h3 className="font-display text-xs font-extrabold uppercase tracking-[0.12em]">
                Penempatan Beranda
              </h3>
              <label className="flex items-center justify-between cursor-pointer py-1">
                <span className="inline-flex items-center gap-2 text-xs font-semibold">
                  <Flame className="h-4 w-4 text-[#E11D2E]" />
                  Pasang di Bilah BREAKING
                </span>
                <input
                  type="checkbox"
                  checked={isBreaking}
                  onChange={(e) => setIsBreaking(e.target.checked)}
                  className="accent-[#E11D2E] h-4 w-4"
                />
              </label>
              <label className="flex items-center justify-between cursor-pointer py-1 border-t border-[#E4E4E7] dark:border-[#27272A] pt-3">
                <span className="inline-flex items-center gap-2 text-xs font-semibold">
                  <Star className="h-4 w-4 text-[#E11D2E]" />
                  Jadikan Headline Utama (Lead)
                </span>
                <input
                  type="checkbox"
                  checked={isFeatured}
                  onChange={(e) => setIsFeatured(e.target.checked)}
                  className="accent-[#E11D2E] h-4 w-4"
                />
              </label>
            </section>
          )}

          {/* Slug & Tags */}
          <section className="border border-[#E4E4E7] dark:border-[#27272A] p-5 space-y-4">
            <h3 className="font-display text-xs font-extrabold uppercase tracking-[0.12em]">
              URL Slug &amp; Tag Topik
            </h3>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="font-mono text-[10px] uppercase text-[#52525B] dark:text-[#A1A1AA]">
                  Slug URL
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setSlug(slugify(title));
                    setSlugLocked(false);
                  }}
                  className="font-mono text-[10px] text-[#E11D2E] hover:underline"
                >
                  Auto-Generate
                </button>
              </div>
              <input
                type="text"
                value={slug}
                onChange={(e) => {
                  setSlugLocked(true);
                  setSlug(slugify(e.target.value));
                }}
                placeholder="judul-berita-anda"
                className="w-full border border-[#E4E4E7] dark:border-[#27272A] bg-transparent px-3 py-2 font-mono text-xs focus:border-[#0B0B0D] dark:focus:border-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-mono text-[10px] uppercase text-[#52525B] dark:text-[#A1A1AA] mb-1">
                Tag Artikel (Tekan Enter)
              </label>
              <div className="flex gap-1.5">
                <input
                  type="text"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === ",") {
                      e.preventDefault();
                      addTag();
                    }
                  }}
                  placeholder="Mis. APBN 2027"
                  className="w-full border border-[#E4E4E7] dark:border-[#27272A] bg-transparent px-3 py-2 text-xs focus:outline-none"
                />
                <button
                  type="button"
                  onClick={addTag}
                  className="border border-[#0B0B0D] dark:border-white px-3 font-mono text-xs font-bold"
                >
                  +
                </button>
              </div>
              {tags.length > 0 && (
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {tags.map((t) => (
                    <span
                      key={t}
                      className="inline-flex items-center gap-1 border border-[#E4E4E7] dark:border-[#27272A] bg-[#F4F4F0] dark:bg-[#141418] px-2 py-0.5 font-mono text-[11px]"
                    >
                      #{t}
                      <button
                        type="button"
                        onClick={() => setTags(tags.filter((x) => x !== t))}
                        aria-label={`Hapus tag ${t}`}
                      >
                        <X className="h-3 w-3 hover:text-[#E11D2E]" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* SEO Search Result Preview */}
          <section className="border border-[#E4E4E7] dark:border-[#27272A] bg-[#F4F4F0] dark:bg-[#141418] p-5 space-y-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#52525B] dark:text-[#A1A1AA]">
              Pratinjau SEO &amp; OpenGraph
            </span>
            <p className="font-mono text-[11px] text-[#52525B] dark:text-[#A1A1AA] truncate">
              publikum.id › berita › {slug || "slug-artikel"}
            </p>
            <p className="font-display text-sm font-bold leading-snug text-[#0B0B0D] dark:text-white line-clamp-2">
              {title || "Judul Berita Anda — PUBLIKUM"}
            </p>
            <p className="text-xs text-[#52525B] dark:text-[#A1A1AA] line-clamp-2">
              {deck ||
                "Teras berita (deck) akan tampil sebagai meta description dan ringkasan OpenGraph saat dibagikan."}
            </p>
          </section>
        </aside>
      </div>

      {/* Live Preview Modal */}
      {previewOpen && (
        <div
          className="fixed inset-0 z-50 overflow-y-auto bg-[#0B0B0D]/80 p-4 sm:p-8"
          onClick={() => setPreviewOpen(false)}
        >
          <div
            className="mx-auto max-w-3xl border border-[#27272A] bg-white dark:bg-[#0B0B0D] text-[#0B0B0D] dark:text-[#F8F8F6] p-6 sm:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-[#E4E4E7] dark:border-[#27272A]">
              <span className="font-mono text-xs uppercase tracking-[0.1em] text-[#E11D2E] font-bold">
                LIVE PREVIEW ARTIKEL • {rubric}
              </span>
              <button
                type="button"
                onClick={() => setPreviewOpen(false)}
                className="border border-[#E4E4E7] dark:border-[#27272A] p-1"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6">
              <span className="bg-[#E11D2E] px-2.5 py-1 font-display text-[11px] font-extrabold uppercase tracking-[0.12em] text-white">
                {rubric}
              </span>
              <h1 className="mt-4 font-display text-3xl sm:text-4xl font-extrabold leading-[1.1] tracking-[-0.03em]">
                {title || "Tanpa Judul"}
              </h1>
              <p className="mt-3 font-editorial italic text-lg text-[#52525B] dark:text-[#A1A1AA]">
                {deck}
              </p>

              {coverUrl && (
                <figure className="mt-6">
                  <img
                    src={coverUrl}
                    alt={coverCaption || title}
                    className="aspect-[16/9] w-full object-cover editorial-photo border border-[#E4E4E7] dark:border-[#27272A]"
                  />
                  <figcaption className="mt-2 text-xs text-[#52525B] dark:text-[#A1A1AA]">
                    {coverCaption}{" "}
                    <strong className="font-mono">
                      Foto: {coverCredit || "[Kredit belum diisi]"}
                    </strong>
                  </figcaption>
                </figure>
              )}

              <SmartBrevityBox points={summaryPoints} />

              {rubric === "KRONIK" && (
                <KronikTimeline
                  events={timelineEvents.filter(
                    (e) => e.date.trim() || e.title.trim()
                  )}
                />
              )}

              <MarkdownRenderer content={content} />
            </div>
          </div>
        </div>
      )}

      {/* 1-Click Instagram 1080x1350 Card Exporter */}
      <InstagramCardModal
        article={draftPreviewObj}
        open={igOpen}
        onClose={() => setIgOpen(false)}
      />
    </div>
  );
}

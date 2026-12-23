"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Check, Copy, Download, RefreshCw, X } from "lucide-react";
import { Article } from "@/lib/types";
import { isMonochromeRubric, stripMarkdown } from "@/lib/utils";

interface InstagramCardModalProps {
  article: Pick<
    Article,
    | "slug"
    | "title"
    | "deck"
    | "rubric"
    | "cover_image_url"
    | "cover_image_credit"
    | "content_markdown"
    | "tags"
  > | null;
  open: boolean;
  onClose: () => void;
}

type CardTheme = "dark_vignette" | "newsprint_light";

const CARD_W = 1080;
const CARD_H = 1350;

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number
): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width <= maxWidth) {
      current = test;
    } else {
      if (current) lines.push(current);
      current = word;
      if (lines.length === maxLines - 1) break;
    }
  }
  if (current && lines.length < maxLines) {
    lines.push(current);
  }

  // Ellipsis if text overflowed
  const joined = lines.join(" ");
  if (joined.length < text.trim().length && lines.length > 0) {
    let last = lines[lines.length - 1];
    while (
      last.length > 4 &&
      ctx.measureText(`${last}…`).width > maxWidth
    ) {
      last = last.slice(0, -1).trim();
    }
    lines[lines.length - 1] = `${last}…`;
  }
  return lines;
}

function drawPublikumMonogramCanvas(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  pColor: string
) {
  ctx.save();
  ctx.translate(x, y);
  const scale = size / 100;
  ctx.scale(scale, scale);

  const pPath = new Path2D(
    "M4 2H50C72.6437 2 91 20.3563 91 43C91 65.6437 72.6437 84 50 84H34V63.5H50C61.3218 63.5 70.5 54.3218 70.5 43C70.5 31.6782 61.3218 22.5 50 22.5H25V98H4V2Z"
  );
  ctx.fillStyle = pColor;
  ctx.fill(pPath);

  ctx.beginPath();
  ctx.arc(48, 43, 11, 0, Math.PI * 2);
  ctx.fillStyle = "#E11D2E";
  ctx.fill();

  ctx.restore();
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  dx: number,
  dy: number,
  dw: number,
  dh: number,
  grayscale: boolean
) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(dx, dy, dw, dh);
  ctx.clip();

  const imgRatio = img.width / img.height;
  const boxRatio = dw / dh;
  let sx = 0;
  let sy = 0;
  let sw = img.width;
  let sh = img.height;

  if (imgRatio > boxRatio) {
    sw = img.height * boxRatio;
    sx = (img.width - sw) / 2;
  } else {
    sh = img.width / boxRatio;
    sy = (img.height - sh) / 2;
  }

  ctx.filter = grayscale
    ? "grayscale(100%) contrast(116%) brightness(95%)"
    : "saturate(92%) contrast(103%)";
  ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
  ctx.restore();
}

function generateNaturalCaption(
  article: NonNullable<InstagramCardModalProps["article"]>
): string {
  const plainBody = stripMarkdown(article.content_markdown);
  const firstParagraph =
    plainBody
      .split(/(?<=[.!?])\s+/)
      .slice(0, 2)
      .join(" ")
      .trim() || article.deck;

  const credit = article.cover_image_credit?.trim() || "Dokumentasi Redaksi";
  const tagsLine = (article.tags || [])
    .slice(0, 4)
    .map((t) => `#${t.replace(/\s+/g, "")}`)
    .join(" ");

  return [
    `${article.title}. ${article.deck}`,
    `${firstParagraph} Baca laporan selengkapnya beserta konteks data dan verifikasi lapangan melalui tautan di bio atau kunjungi publikum.id/berita/${article.slug}.`,
    `Rubrik ${article.rubric} — PUBLIKUM.\nFoto: ${credit}\n\n#PUBLIKUM #publikumid ${tagsLine}`.trim(),
  ].join("\n\n");
}

export function InstagramCardModal({
  article,
  open,
  onClose,
}: InstagramCardModalProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [cardTheme, setCardTheme] = useState<CardTheme>("dark_vignette");
  const [bwMode, setBwMode] = useState(false);
  const [rendering, setRendering] = useState(false);
  const [copiedCaption, setCopiedCaption] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (article) {
      setBwMode(isMonochromeRubric(article.rubric));
    }
  }, [article]);

  const caption = useMemo(
    () => (article ? generateNaturalCaption(article) : ""),
    [article]
  );

  const renderCard = useCallback(async () => {
    if (!article || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    setRendering(true);
    setImgError(false);

    // Wait for web fonts to be ready before drawing
    if (typeof document !== "undefined" && document.fonts) {
      await document.fonts.ready;
    }

    // Load photo directly with CORS first (Unsplash/Supabase support ACAO *), falling back to same-origin proxy
    let loadedImage: HTMLImageElement | null = null;
    if (article.cover_image_url) {
      const loadImg = (src: string) =>
        new Promise<HTMLImageElement | null>((resolve) => {
          const img = new Image();
          img.crossOrigin = "anonymous";
          img.onload = () => resolve(img);
          img.onerror = () => resolve(null);
          img.src = src;
        });

      loadedImage = await loadImg(article.cover_image_url);
      if (!loadedImage && article.cover_image_url.startsWith("https://")) {
        loadedImage = await loadImg(
          `/api/cms/image-proxy?url=${encodeURIComponent(article.cover_image_url)}`
        );
      }
      if (!loadedImage) {
        setImgError(true);
      }
    }

    ctx.clearRect(0, 0, CARD_W, CARD_H);

    const creditText = `Foto: ${article.cover_image_credit?.trim() || "Redaksi PUBLIKUM"}`;

    if (cardTheme === "dark_vignette") {
      // === DARK VIGNETTE MODE (1080x1350) ===
      ctx.fillStyle = "#0B0B0D";
      ctx.fillRect(0, 0, CARD_W, CARD_H);

      if (loadedImage) {
        drawCoverImage(ctx, loadedImage, 0, 0, CARD_W, CARD_H, bwMode);
      }

      // Multi-stop bottom editorial vignette
      const grad = ctx.createLinearGradient(0, 0, 0, CARD_H);
      grad.addColorStop(0, "rgba(11, 11, 13, 0.32)");
      grad.addColorStop(0.42, "rgba(11, 11, 13, 0.12)");
      grad.addColorStop(0.64, "rgba(11, 11, 13, 0.72)");
      grad.addColorStop(1, "rgba(11, 11, 13, 0.96)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, CARD_W, CARD_H);

      // Top Vermilion Accent Hairline
      ctx.fillStyle = "#E11D2E";
      ctx.fillRect(0, 0, CARD_W, 8);

      // Top-Left Rubric Badge
      ctx.font = '800 24px "Plus Jakarta Sans", Inter, sans-serif';
      const badgeLabel = article.rubric.toUpperCase();
      const badgeW = ctx.measureText(badgeLabel).width + 44;
      ctx.fillStyle = "#E11D2E";
      ctx.fillRect(64, 68, badgeW, 50);
      ctx.fillStyle = "#FFFFFF";
      ctx.textBaseline = "middle";
      ctx.fillText(badgeLabel, 86, 94);

      // Top-Right Standalone P Monogram (White + Vermilion live dot)
      drawPublikumMonogramCanvas(ctx, CARD_W - 64 - 64, 60, 66, "#FFFFFF");

      // Bottom Content Stack
      const maxTextW = CARD_W - 128;
      ctx.font = '800 62px "Plus Jakarta Sans", Inter, sans-serif';
      const titleLines = wrapLines(ctx, article.title, maxTextW, 4);
      const titleLineH = 74;

      ctx.font = 'italic 500 30px "Newsreader", Georgia, serif';
      const deckLines = article.deck
        ? wrapLines(ctx, article.deck, maxTextW, 2)
        : [];
      const deckLineH = 42;

      const footerY = CARD_H - 76;
      const deckBlockH = deckLines.length > 0 ? deckLines.length * deckLineH + 34 : 0;
      const titleStartY =
        footerY - 64 - deckBlockH - titleLines.length * titleLineH;

      // Red accent rule above headline
      ctx.fillStyle = "#E11D2E";
      ctx.fillRect(64, titleStartY - 30, 88, 6);

      // Draw Headline
      ctx.font = '800 62px "Plus Jakarta Sans", Inter, sans-serif';
      ctx.fillStyle = "#FFFFFF";
      ctx.textBaseline = "top";
      titleLines.forEach((line, i) => {
        ctx.fillText(line, 64, titleStartY + i * titleLineH);
      });

      // Draw Deck
      if (deckLines.length > 0) {
        const deckStartY = titleStartY + titleLines.length * titleLineH + 22;
        ctx.font = 'italic 500 30px "Newsreader", Georgia, serif';
        ctx.fillStyle = "#D4D4D8";
        deckLines.forEach((line, i) => {
          ctx.fillText(line, 64, deckStartY + i * deckLineH);
        });
      }

      // Bottom Hairline & Credits
      ctx.strokeStyle = "rgba(255, 255, 255, 0.22)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(64, footerY - 26);
      ctx.lineTo(CARD_W - 64, footerY - 26);
      ctx.stroke();

      ctx.font = '600 22px "Inter", sans-serif';
      ctx.fillStyle = "#A1A1AA";
      ctx.textBaseline = "middle";
      ctx.fillText(creditText, 64, footerY + 6);

      ctx.font = '800 22px "Plus Jakarta Sans", Inter, sans-serif';
      ctx.fillStyle = "#FFFFFF";
      const domainW = ctx.measureText("PUBLIKUM.ID").width;
      ctx.fillText("PUBLIKUM.ID", CARD_W - 64 - domainW, footerY + 6);
    } else {
      // === NEWSPRINT LIGHT MODE (1080x1350) ===
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(0, 0, CARD_W, CARD_H);

      // Subtle Paper Neutral header band
      ctx.fillStyle = "#F4F4F0";
      ctx.fillRect(0, 0, CARD_W, 132);

      // Top Vermilion Strip
      ctx.fillStyle = "#E11D2E";
      ctx.fillRect(0, 0, CARD_W, 8);

      // Header Hairline
      ctx.strokeStyle = "#E4E4E7";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, 132);
      ctx.lineTo(CARD_W, 132);
      ctx.stroke();

      // Top-Left Rubric Badge
      ctx.font = '800 23px "Plus Jakarta Sans", Inter, sans-serif';
      const badgeLabel = article.rubric.toUpperCase();
      const badgeW = ctx.measureText(badgeLabel).width + 40;
      ctx.fillStyle = "#E11D2E";
      ctx.fillRect(60, 46, badgeW, 46);
      ctx.fillStyle = "#FFFFFF";
      ctx.textBaseline = "middle";
      ctx.fillText(badgeLabel, 80, 70);

      // Top-Right Standalone P Monogram (Obsidian + Vermilion)
      drawPublikumMonogramCanvas(ctx, CARD_W - 60 - 58, 38, 60, "#0B0B0D");

      // Sharp Framed Editorial Photo (Upper Half)
      const photoX = 60;
      const photoY = 172;
      const photoW = CARD_W - 120;
      const photoH = 560;

      ctx.fillStyle = "#F4F4F0";
      ctx.fillRect(photoX, photoY, photoW, photoH);
      if (loadedImage) {
        drawCoverImage(ctx, loadedImage, photoX, photoY, photoW, photoH, bwMode);
      }
      ctx.strokeStyle = "#E4E4E7";
      ctx.lineWidth = 2;
      ctx.strokeRect(photoX, photoY, photoW, photoH);

      // Photo Credit right beneath photo
      ctx.font = '500 20px "Inter", sans-serif';
      ctx.fillStyle = "#52525B";
      ctx.textBaseline = "top";
      ctx.fillText(creditText, photoX, photoY + photoH + 16);

      // Headline + Deck below
      const maxTextW = CARD_W - 120;
      const headlineY = photoY + photoH + 66;

      ctx.font = '800 54px "Plus Jakarta Sans", Inter, sans-serif';
      ctx.fillStyle = "#0B0B0D";
      const titleLines = wrapLines(ctx, article.title, maxTextW, 4);
      const titleLineH = 66;
      titleLines.forEach((line, i) => {
        ctx.fillText(line, 60, headlineY + i * titleLineH);
      });

      if (article.deck) {
        const deckY = headlineY + titleLines.length * titleLineH + 22;
        ctx.font = 'italic 500 28px "Newsreader", Georgia, serif';
        ctx.fillStyle = "#52525B";
        const deckLines = wrapLines(ctx, article.deck, maxTextW, 3);
        deckLines.forEach((line, i) => {
          ctx.fillText(line, 60, deckY + i * 38);
        });
      }

      // Bottom Footer Bar
      const footerY = CARD_H - 76;
      ctx.strokeStyle = "#0B0B0D";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(60, footerY - 26);
      ctx.lineTo(CARD_W - 60, footerY - 26);
      ctx.stroke();

      ctx.font = '600 21px "Inter", sans-serif';
      ctx.fillStyle = "#52525B";
      ctx.textBaseline = "middle";
      ctx.fillText("Baca lengkapnya di publikum.id", 60, footerY + 6);

      ctx.font = '800 22px "Plus Jakarta Sans", Inter, sans-serif';
      ctx.fillStyle = "#E11D2E";
      const handleW = ctx.measureText("@PUBLIKUM.ID").width;
      ctx.fillText("@PUBLIKUM.ID", CARD_W - 60 - handleW, footerY + 6);
    }

    setRendering(false);
  }, [article, cardTheme, bwMode]);

  useEffect(() => {
    if (open && article) {
      renderCard();
    }
  }, [open, article, renderCard]);

  if (!open || !article) return null;

  const handleDownloadPng = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.download = `publikum-ig-${article.slug || "card"}-${cardTheme}.png`;
    link.href = dataUrl;
    link.click();
  };

  const handleCopyCaption = async () => {
    try {
      await navigator.clipboard.writeText(caption);
      setCopiedCaption(true);
      setTimeout(() => setCopiedCaption(false), 2200);
    } catch {
      // No-op
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0B0D]/80 p-4 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Buat Kartu Instagram 1080x1350"
    >
      <div
        className="w-full max-w-5xl border border-[#27272A] bg-white dark:bg-[#0B0B0D] text-[#0B0B0D] dark:text-[#F8F8F6] rounded-[2px] overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E4E4E7] dark:border-[#27272A] px-6 py-4 bg-[#F4F4F0] dark:bg-[#141418]">
          <div>
            <div className="flex items-center gap-2 text-[10px] font-display font-extrabold uppercase tracking-[0.14em] text-[#E11D2E]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E11D2E]" />
              OPERASIONAL MEDIA SOSIAL • HTML5 CANVAS
            </div>
            <h2 className="mt-0.5 font-display text-lg font-extrabold tracking-[-0.025em]">
              Buat Kartu IG (1080 × 1350)
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal kartu IG"
            className="border border-[#E4E4E7] dark:border-[#27272A] p-1.5 hover:border-[#E11D2E] hover:text-[#E11D2E]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Live 4:5 Canvas Preview */}
          <div className="lg:col-span-6 p-6 bg-[#F4F4F0] dark:bg-[#111114] border-b lg:border-b-0 lg:border-r border-[#E4E4E7] dark:border-[#27272A] flex flex-col items-center justify-center">
            <div className="relative w-full max-w-[360px] aspect-[4/5] border border-[#E4E4E7] dark:border-[#27272A] bg-[#0B0B0D]">
              <canvas
                ref={canvasRef}
                width={CARD_W}
                height={CARD_H}
                className="h-full w-full block"
              />
              {rendering && (
                <div className="absolute inset-0 flex items-center justify-center bg-[#0B0B0D]/60 text-white text-xs font-mono">
                  Merender 1080×1350...
                </div>
              )}
            </div>
            <div className="mt-3 flex items-center gap-3 text-[11px] font-mono text-[#52525B] dark:text-[#A1A1AA]">
              <span>Resolusi Asli: 1080 × 1350 px (4:5)</span>
              <span>•</span>
              <span>PNG Lokal Bersih</span>
            </div>
            {imgError && (
              <p className="mt-2 text-xs text-[#E11D2E] text-center">
                Foto eksternal tidak dapat dimuat ke canvas; kartu tetap dapat
                diunduh dengan latar editorial.
              </p>
            )}
          </div>

          {/* Right: Controls & Caption Generator */}
          <div className="lg:col-span-6 p-6 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              {/* Theme Switcher */}
              <div>
                <label className="block font-display text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#52525B] dark:text-[#A1A1AA] mb-2">
                  Gaya Visual Kartu
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setCardTheme("dark_vignette")}
                    className={`border px-4 py-3 text-left transition-colors ${
                      cardTheme === "dark_vignette"
                        ? "border-[#E11D2E] bg-[#0B0B0D] text-white"
                        : "border-[#E4E4E7] dark:border-[#27272A] hover:border-[#0B0B0D] dark:hover:border-white"
                    }`}
                  >
                    <span className="block font-display text-xs font-extrabold uppercase tracking-[0.06em]">
                      Dark Vignette
                    </span>
                    <span className="mt-0.5 block text-[11px] opacity-75">
                      Foto penuh + gradien Obsidian
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setCardTheme("newsprint_light")}
                    className={`border px-4 py-3 text-left transition-colors ${
                      cardTheme === "newsprint_light"
                        ? "border-[#E11D2E] bg-[#F4F4F0] text-[#0B0B0D]"
                        : "border-[#E4E4E7] dark:border-[#27272A] hover:border-[#0B0B0D] dark:hover:border-white"
                    }`}
                  >
                    <span className="block font-display text-xs font-extrabold uppercase tracking-[0.06em]">
                      Newsprint Light
                    </span>
                    <span className="mt-0.5 block text-[11px] opacity-75">
                      Bingkai Swiss terang + deck
                    </span>
                  </button>
                </div>
              </div>

              {/* Monochrome Toggle */}
              <div className="flex items-center justify-between border border-[#E4E4E7] dark:border-[#27272A] px-4 py-3">
                <div>
                  <p className="font-display text-xs font-bold uppercase tracking-[0.06em]">
                    Mode Hitam-Putih Kontras Tinggi (B&amp;W)
                  </p>
                  <p className="text-[11px] text-[#52525B] dark:text-[#A1A1AA]">
                    Direkomendasikan khusus untuk rubrik KRONIK &amp; OPINI
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setBwMode((prev) => !prev)}
                  className={`px-3 py-1.5 font-mono text-[11px] font-bold uppercase transition-colors ${
                    bwMode
                      ? "bg-[#E11D2E] text-white"
                      : "border border-[#E4E4E7] dark:border-[#27272A] text-[#52525B]"
                  }`}
                >
                  {bwMode ? "B&W AKTIF" : "BERWARNA"}
                </button>
              </div>

              {/* Clean Flowing IG Caption */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="font-display text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#52525B] dark:text-[#A1A1AA]">
                    Caption Instagram Siap Pakai
                  </label>
                  <button
                    type="button"
                    onClick={handleCopyCaption}
                    className="inline-flex items-center gap-1.5 text-xs font-display font-bold uppercase tracking-[0.06em] text-[#E11D2E] hover:underline"
                  >
                    {copiedCaption ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        Caption Tersalin
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy Caption IG
                      </>
                    )}
                  </button>
                </div>
                <textarea
                  readOnly
                  rows={7}
                  value={caption}
                  className="w-full border border-[#E4E4E7] dark:border-[#27272A] bg-[#F4F4F0] dark:bg-[#141418] p-3.5 text-xs leading-relaxed font-sans focus:outline-none"
                />
              </div>
            </div>

            {/* Bottom Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#E4E4E7] dark:border-[#27272A]">
              <button
                type="button"
                onClick={handleDownloadPng}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-[#E11D2E] px-5 py-3 font-display text-xs font-extrabold uppercase tracking-[0.1em] text-white hover:bg-[#0B0B0D] dark:hover:bg-white dark:hover:text-[#0B0B0D] transition-colors"
              >
                <Download className="h-4 w-4" />
                Unduh PNG (1080×1350)
              </button>
              <button
                type="button"
                onClick={renderCard}
                className="inline-flex items-center gap-1.5 border border-[#E4E4E7] dark:border-[#27272A] px-4 py-3 font-display text-xs font-bold uppercase tracking-[0.08em] hover:border-[#0B0B0D] dark:hover:border-white"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Render Ulang
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import { Check, ChevronDown, ChevronUp, Copy, Share2 } from "lucide-react";

interface ShareBarProps {
  title: string;
  slug: string;
}

export function ArticleShareBar({ title, slug }: ShareBarProps) {
  const [copied, setCopied] = useState(false);

  const getUrl = () => {
    if (typeof window !== "undefined") {
      return `${window.location.origin}/berita/${slug}`;
    }
    return `https://publikum.id/berita/${slug}`;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(getUrl());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback no-op
    }
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent(`${title}\n\nBaca selengkapnya di PUBLIKUM: ${getUrl()}`);
    window.open(`https://wa.me/?text=${text}`, "_blank", "noopener,noreferrer");
  };

  const handleX = () => {
    const text = encodeURIComponent(`${title} — via @publikum_id`);
    const url = encodeURIComponent(getUrl());
    window.open(
      `https://x.com/intent/tweet?text=${text}&url=${url}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="flex flex-wrap sm:flex-nowrap items-center gap-1.5 shrink-0">
      <span className="inline-flex items-center gap-1 text-xs font-mono uppercase tracking-[0.06em] text-[#52525B] dark:text-[#A1A1AA] mr-0.5 whitespace-nowrap">
        <Share2 className="h-3.5 w-3.5" />
        Bagikan
      </span>
      <button
        type="button"
        onClick={handleWhatsApp}
        className="whitespace-nowrap border border-[#E4E4E7] dark:border-[#27272A] px-2.5 py-1.5 text-xs font-sans font-bold uppercase tracking-[0.04em] rounded-[2px] hover:border-[#0B0B0D] dark:hover:border-white hover:bg-[#0B0B0D] hover:text-white dark:hover:bg-white dark:hover:text-[#0B0B0D] transition-colors cursor-pointer"
      >
        WhatsApp
      </button>
      <button
        type="button"
        onClick={handleX}
        className="whitespace-nowrap border border-[#E4E4E7] dark:border-[#27272A] px-2.5 py-1.5 text-xs font-sans font-bold uppercase tracking-[0.04em] rounded-[2px] hover:border-[#0B0B0D] dark:hover:border-white hover:bg-[#0B0B0D] hover:text-white dark:hover:bg-white dark:hover:text-[#0B0B0D] transition-colors cursor-pointer"
      >
        X / Twitter
      </button>
      <button
        type="button"
        onClick={handleCopy}
        className="whitespace-nowrap inline-flex items-center gap-1 border border-[#E4E4E7] dark:border-[#27272A] px-2.5 py-1.5 text-xs font-sans font-bold uppercase tracking-[0.04em] rounded-[2px] hover:border-[#E11D2E] hover:text-[#E11D2E] transition-colors cursor-pointer"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-[#E11D2E]" />
            Tersalin
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" />
            Salin Tautan
          </>
        )}
      </button>
    </div>
  );
}

interface SmartBrevityBoxProps {
  points: string[];
}

export function SmartBrevityBox({ points }: SmartBrevityBoxProps) {
  const [open, setOpen] = useState(true);
  const validPoints = points.filter((p) => p && p.trim().length > 0);

  if (validPoints.length === 0) return null;

  return (
    <section
      aria-label="Intinya dalam 30 Detik"
      className="my-8 border border-[#E4E4E7] dark:border-[#27272A] border-l-[3px] border-l-[#E11D2E] bg-[#F4F4F0] dark:bg-[#141418]"
    >
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full items-center justify-between px-5 py-4 text-left"
      >
        <div className="flex items-center gap-2.5">
          <span className="h-2 w-2 rounded-full bg-[#E11D2E]" />
          <span className="font-display text-xs font-extrabold uppercase tracking-[0.12em] text-[#0B0B0D] dark:text-white">
            Intinya dalam 30 Detik
          </span>
        </div>
        <span className="text-[#52525B] dark:text-[#A1A1AA]">
          {open ? (
            <ChevronUp className="h-4 w-4" />
          ) : (
            <ChevronDown className="h-4 w-4" />
          )}
        </span>
      </button>

      {open && (
        <ul className="border-t border-[#E4E4E7] dark:border-[#27272A] px-5 py-4 space-y-3">
          {validPoints.map((point, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3 text-[15px] leading-relaxed text-[#0B0B0D] dark:text-[#E4E4E7]"
            >
              <span className="mt-1.5 font-mono text-xs font-bold text-[#E11D2E] shrink-0">
                0{idx + 1}
              </span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

import React from "react";
import { TimelineEvent } from "@/lib/types";

interface KronikTimelineProps {
  events: TimelineEvent[];
}

export function KronikTimeline({ events }: KronikTimelineProps) {
  if (!events || events.length === 0) return null;

  return (
    <section
      aria-label="Linimasa Kronik Terverifikasi"
      className="my-10 border border-[#27272A] bg-[#0B0B0D] text-[#F8F8F6] p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-[#27272A]">
        <div>
          <div className="flex items-center gap-2 text-[10px] font-display font-extrabold uppercase tracking-[0.14em] text-[#E11D2E]">
            <span className="h-2 w-2 rounded-full bg-[#E11D2E]" />
            KRONIK • LINIMASA TERVERIFIKASI
          </div>
          <h2 className="mt-1.5 font-display text-xl sm:text-2xl font-extrabold tracking-[-0.025em] text-white">
            Runtutan Peristiwa dari Awal hingga Posisi Terbaru
          </h2>
        </div>
        <span className="font-mono text-xs text-[#A1A1AA] border border-[#27272A] px-2.5 py-1">
          {events.length} Titik Kunci
        </span>
      </div>

      <ol className="relative mt-8 ml-2 border-l border-[#27272A] space-y-8">
        {events.map((ev, index) => {
          const isLatest = index === events.length - 1;
          return (
            <li key={`${ev.date}-${index}`} className="relative pl-7">
              {/* Vermilion Chronological Node */}
              <span
                className={`absolute -left-[6.5px] top-1.5 h-3 w-3 rounded-full border-2 border-[#0B0B0D] ${
                  isLatest ? "bg-[#E11D2E] live-dot-pulse" : "bg-[#E11D2E]"
                }`}
              />

              <div className="flex flex-wrap items-center gap-2.5">
                <time className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#E11D2E]">
                  {ev.date}
                </time>
                {isLatest && (
                  <span className="bg-[#E11D2E] px-2 py-0.5 font-display text-[10px] font-extrabold uppercase tracking-[0.1em] text-white">
                    Posisi Terbaru
                  </span>
                )}
              </div>

              <h3 className="mt-1.5 font-display text-lg font-bold tracking-[-0.02em] text-white">
                {ev.title}
              </h3>

              <p className="mt-1.5 font-editorial text-[16px] leading-relaxed text-[#D4D4D8]">
                {ev.description}
              </p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

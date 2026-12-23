import React from "react";

interface MonogramProps {
  className?: string;
  size?: number;
  variant?: "auto" | "light" | "dark";
}

/**
 * Swiss-modernist open-bowl geometric 'P' monogram with centered solid #E11D2E live-dot.
 * Faithfully derived from PUBLIKUM brand mark sheets (LOGO 1–4).
 */
export function PublikumMonogram({
  className = "",
  size = 32,
  variant = "auto",
}: MonogramProps) {
  const fillClass =
    variant === "light"
      ? "fill-white"
      : variant === "dark"
        ? "fill-[#0B0B0D]"
        : "fill-[#0B0B0D] dark:fill-white";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 96 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="PUBLIKUM"
      className={`shrink-0 ${className}`}
    >
      {/* Open-bowl Swiss geometric P stem & curved counter */}
      <path
        d="M4 2H50C72.6437 2 91 20.3563 91 43C91 65.6437 72.6437 84 50 84H34V63.5H50C61.3218 63.5 70.5 54.3218 70.5 43C70.5 31.6782 61.3218 22.5 50 22.5H25V98H4V2Z"
        className={fillClass}
      />
      {/* Solid Editorial Vermilion Live-Dot centered in bowl */}
      <circle cx="48" cy="43" r="11" fill="#E11D2E" />
    </svg>
  );
}

interface LockupProps {
  className?: string;
  monogramSize?: number;
  variant?: "auto" | "light" | "dark";
}

/**
 * Horizontal navbar & footer lockup: Geometric P monogram + heavy all-caps PUBLIKUM wordmark.
 */
export function PublikumLockup({
  className = "",
  monogramSize = 30,
  variant = "auto",
}: LockupProps) {
  const textClass =
    variant === "light"
      ? "text-white"
      : variant === "dark"
        ? "text-[#0B0B0D]"
        : "text-[#0B0B0D] dark:text-white";

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <PublikumMonogram size={monogramSize} variant={variant} />
      <span
        className={`font-display text-[1.35rem] sm:text-[1.5rem] font-extrabold uppercase tracking-[-0.04em] leading-none ${textClass}`}
      >
        PUBLIKUM
      </span>
    </span>
  );
}

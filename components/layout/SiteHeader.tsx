"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Moon, Search, Sun, X } from "lucide-react";
import { PublikumLockup, PublikumMonogram } from "@/components/brand/PublikumLogo";
import { useTheme } from "@/components/providers/ThemeProvider";
import { SearchModal } from "./SearchModal";
import { ArticleSummary, RUBRICS } from "@/lib/types";
import { formatIndonesianFullDate, isBreakingActive } from "@/lib/utils";

interface SiteHeaderProps {
  articles: ArticleSummary[];
  breakingArticle?: ArticleSummary | null;
}

export function SiteHeader({ articles, breakingArticle }: SiteHeaderProps) {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const todayDate = formatIndonesianFullDate(new Date());

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 44);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const flashItem = breakingArticle || articles[0];

  return (
    <>
      {/* Slim Top Utility Bar */}
      <div className="border-b border-[#E4E4E7] dark:border-[#27272A] bg-[#F4F4F0] dark:bg-[#0B0B0D] text-[#0B0B0D] dark:text-[#F8F8F6]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 h-10 flex items-center justify-between gap-4 text-xs font-medium">
          <div className="flex items-center gap-3 min-w-0">
            <span className="hidden sm:inline-block text-[#52525B] dark:text-[#A1A1AA] whitespace-nowrap">
              {todayDate}
            </span>
            <span className="hidden sm:inline-block text-[#E4E4E7] dark:text-[#27272A]">
              |
            </span>
            <div className="flex items-center gap-2 min-w-0">
              {isBreakingActive(flashItem?.published_at, flashItem?.is_breaking ?? false) ? (
                <span className="inline-flex items-center gap-1.5 text-[#E11D2E] font-bold uppercase tracking-[0.08em] shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E11D2E] live-dot-pulse" />
                  Breaking
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-[#52525B] dark:text-[#A1A1AA] font-bold uppercase tracking-[0.08em] shrink-0">
                  Terbaru
                </span>
              )}
              {flashItem ? (
                <Link
                  href={`/berita/${flashItem.slug}`}
                  className="truncate hover:text-[#E11D2E] transition-colors font-medium text-[#0B0B0D] dark:text-[#F8F8F6]"
                >
                  {flashItem.title}
                </Link>
              ) : (
                <span className="truncate text-[#52525B] dark:text-[#A1A1AA]">
                  Berita Terverifikasi &amp; Konteks Tajam
                </span>
              )}
            </div>
          </div>

          <div className="hidden md:flex items-center gap-4 shrink-0 text-xs">
            <Link
              href="/tentang"
              className="text-[#52525B] dark:text-[#A1A1AA] hover:text-[#0B0B0D] dark:hover:text-white transition-colors"
            >
              Tentang
            </Link>
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex items-center gap-1.5 text-[#52525B] dark:text-[#A1A1AA] hover:text-[#0B0B0D] dark:hover:text-white transition-colors cursor-pointer"
              aria-label="Ubah tema"
            >
              {theme === "dark" ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-[#E11D2E]" />
                  <span>Mode Terang</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5" />
                  <span>Mode Gelap</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header
        className={`sticky top-0 z-40 border-b border-[#E4E4E7] dark:border-[#27272A] bg-white/95 dark:bg-[#0B0B0D]/95 backdrop-blur-sm transition-colors ${
          scrolled ? "border-[#0B0B0D]/20 dark:border-[#27272A]" : ""
        }`}
      >
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Brand Lockup */}
          <Link
            href="/"
            aria-label="PUBLIKUM Beranda"
            className="flex items-center shrink-0 group"
          >
            <span className="sm:hidden">
              <PublikumMonogram size={28} />
            </span>
            <span className="hidden sm:inline-flex">
              <PublikumLockup monogramSize={26} />
            </span>
          </Link>

          {/* Desktop 5 Locked Rubrics */}
          <nav
            aria-label="Rubrik Utama"
            className="hidden lg:flex items-center gap-7"
          >
            {RUBRICS.map((rubric) => {
              const href = `/rubrik/${rubric.slug}`;
              const active = pathname === href;
              return (
                <Link
                  key={rubric.slug}
                  href={href}
                  className={`relative py-2 text-[13px] font-bold uppercase tracking-[0.07em] transition-colors ${
                    active
                      ? "text-[#E11D2E]"
                      : "text-[#0B0B0D] dark:text-[#F8F8F6] hover:text-[#E11D2E]"
                  }`}
                >
                  {rubric.label}
                  {active && (
                    <span className="absolute left-0 right-0 -bottom-[17px] h-[2px] bg-[#E11D2E]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Cari berita"
              className="inline-flex items-center gap-2 px-3 py-2 border border-[#E4E4E7] dark:border-[#27272A] hover:border-[#0B0B0D] dark:hover:border-white text-[13px] font-semibold rounded-[2px] transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4" />
              <span className="hidden sm:inline">Cari</span>
              <kbd className="hidden md:inline-block ml-1 px-1.5 py-0.5 text-xs font-mono text-[#52525B] dark:text-[#A1A1AA] bg-[#F4F4F0] dark:bg-[#141418] border border-[#E4E4E7] dark:border-[#27272A]">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
              className="md:hidden inline-flex items-center justify-center w-9 h-9 border border-[#E4E4E7] dark:border-[#27272A] hover:border-[#0B0B0D] dark:hover:border-white transition-colors cursor-pointer"
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4 text-[#E11D2E]" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? "Tutup menu" : "Buka menu"}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 border border-[#E4E4E7] dark:border-[#27272A] hover:border-[#0B0B0D] dark:hover:border-white transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu (only rendered when open — no duplicate DOM) */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#0B0B0D]">
            <nav aria-label="Menu Seluler" className="px-4 py-4 space-y-1">
              {RUBRICS.map((rubric) => {
                const href = `/rubrik/${rubric.slug}`;
                const active = pathname === href;
                return (
                  <Link
                    key={rubric.slug}
                    href={href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block py-2.5 px-2 border-b border-[#E4E4E7] dark:border-[#27272A] text-[13px] font-bold uppercase tracking-[0.08em] ${
                      active
                        ? "text-[#E11D2E]"
                        : "text-[#0B0B0D] dark:text-[#F8F8F6]"
                    }`}
                  >
                    {rubric.label}
                  </Link>
                );
              })}
              <div className="pt-3 flex flex-wrap gap-4 px-2 text-xs text-[#52525B] dark:text-[#A1A1AA]">
                <Link href="/tentang" onClick={() => setMobileMenuOpen(false)}>
                  Tentang Kami
                </Link>
                <Link
                  href="/pedoman-media-siber"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Pedoman Media Siber
                </Link>
                <Link
                  href="/kebijakan-koreksi"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Kebijakan Koreksi
                </Link>
                <Link href="/kontak" onClick={() => setMobileMenuOpen(false)}>
                  Kontak
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>

      {searchOpen && (
        <SearchModal
          open={searchOpen}
          onClose={() => setSearchOpen(false)}
          articles={articles}
        />
      )}
    </>
  );
}

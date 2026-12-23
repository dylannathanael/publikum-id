"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Moon, Search, Sun, X } from "lucide-react";
import { PublikumLockup, PublikumMonogram } from "@/components/brand/PublikumLogo";
import { useTheme } from "@/components/providers/ThemeProvider";
import { SearchModal } from "./SearchModal";
import { Article, RUBRICS } from "@/lib/types";
import { formatIndonesianFullDate } from "@/lib/utils";

interface SiteHeaderProps {
  articles: Article[];
  breakingArticle?: Article | null;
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
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 h-9 text-[11px] font-medium">
          {/* Date + Single Clean Breaking Flash */}
          <div className="flex min-w-0 items-center gap-3">
            <time className="hidden md:inline-block shrink-0 font-mono uppercase tracking-[0.04em] text-[#52525B] dark:text-[#A1A1AA]">
              {todayDate}
            </time>
            <span className="hidden md:inline-block h-3 w-px bg-[#E4E4E7] dark:bg-[#27272A]" />

            {flashItem && (
              <Link
                href={`/berita/${flashItem.slug}`}
                className="group flex min-w-0 items-center gap-2 hover:text-[#E11D2E] transition-colors"
              >
                <span className="inline-flex shrink-0 items-center gap-1.5 font-display text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#E11D2E]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E11D2E] live-dot-pulse" />
                  BREAKING
                </span>
                <span className="truncate font-sans text-[11.5px] text-[#0B0B0D] dark:text-[#E4E4E7] group-hover:text-[#E11D2E] transition-colors">
                  {flashItem.title}
                </span>
              </Link>
            )}
          </div>

          {/* Right Utility Controls */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 text-[#52525B] dark:text-[#A1A1AA] hover:text-[#0B0B0D] dark:hover:text-white transition-colors"
              aria-label="Cari artikel"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden lg:inline">Cari</span>
              <kbd className="border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#141418] px-1 py-0.5 font-mono text-[9px] leading-none">
                ⌘K
              </kbd>
            </button>

            <span className="hidden sm:inline-block h-3 w-px bg-[#E4E4E7] dark:bg-[#27272A]" />

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Ubah tema terang atau gelap"
              className="inline-flex items-center gap-1.5 text-[#52525B] dark:text-[#A1A1AA] hover:text-[#0B0B0D] dark:hover:text-white transition-colors"
            >
              {theme === "dark" ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-[#E11D2E]" />
                  <span className="hidden md:inline">Mode Terang</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5" />
                  <span className="hidden md:inline">Mode Gelap</span>
                </>
              )}
            </button>

            <span className="h-3 w-px bg-[#E4E4E7] dark:bg-[#27272A]" />

            <Link
              href="/redaksi"
              className="uppercase tracking-[0.08em] font-semibold text-[#52525B] dark:text-[#A1A1AA] hover:text-[#E11D2E] transition-colors"
            >
              Redaksi
            </Link>
          </div>
        </div>
      </div>

      {/* Main Sticky Editorial Navbar */}
      <header className="sticky top-0 z-40 border-b border-[#E4E4E7] dark:border-[#27272A] bg-white/95 dark:bg-[#0B0B0D]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 h-16">
          {/* Brand Lockup (desktop) / Standalone P monogram when scrolled on compact mobile */}
          <Link
            href="/"
            className="flex items-center shrink-0 focus:outline-none"
            aria-label="Beranda PUBLIKUM"
          >
            <span className="hidden sm:inline-flex">
              <PublikumLockup monogramSize={28} />
            </span>
            <span className="inline-flex sm:hidden items-center gap-2">
              {scrolled ? (
                <PublikumMonogram size={28} />
              ) : (
                <PublikumLockup monogramSize={26} />
              )}
            </span>
          </Link>

          {/* Centered 5 Locked Rubrics */}
          <nav
            aria-label="Rubrik Utama"
            className="hidden lg:flex items-center justify-center gap-1"
          >
            {RUBRICS.map((rubric) => {
              const href = `/rubrik/${rubric.slug}`;
              const isActive = pathname === href;
              return (
                <Link
                  key={rubric.slug}
                  href={href}
                  className={`relative px-4 py-2 font-display text-[13px] font-bold uppercase tracking-[0.06em] transition-colors ${
                    isActive
                      ? "text-[#E11D2E]"
                      : "text-[#0B0B0D] dark:text-[#F8F8F6] hover:text-[#E11D2E]"
                  }`}
                >
                  {rubric.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-4 right-4 h-[2px] bg-[#E11D2E]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Buka pencarian"
              className="inline-flex lg:hidden items-center justify-center h-9 w-9 border border-[#E4E4E7] dark:border-[#27272A] text-[#0B0B0D] dark:text-white"
            >
              <Search className="h-4 w-4" />
            </button>

            <Link
              href="/rubrik/kronik"
              className="hidden lg:inline-flex items-center gap-2 border border-[#0B0B0D] dark:border-[#27272A] bg-[#0B0B0D] dark:bg-[#141418] px-3.5 py-2 text-[11px] font-display font-bold uppercase tracking-[0.09em] text-white hover:bg-[#E11D2E] hover:border-[#E11D2E] transition-colors"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#E11D2E] group-hover:bg-white" />
              Arsip Kronik
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Menu navigasi"
              className="inline-flex lg:hidden items-center justify-center h-9 w-9 border border-[#E4E4E7] dark:border-[#27272A] text-[#0B0B0D] dark:text-white"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Quick Horizontal Rubric Strip */}
        <div className="lg:hidden border-t border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#0B0B0D]">
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar px-4 py-2">
            {RUBRICS.map((rubric) => {
              const href = `/rubrik/${rubric.slug}`;
              const isActive = pathname === href;
              return (
                <Link
                  key={rubric.slug}
                  href={href}
                  className={`shrink-0 px-3 py-1 font-display text-[11px] font-bold uppercase tracking-[0.07em] transition-colors ${
                    isActive
                      ? "bg-[#E11D2E] text-white"
                      : "text-[#0B0B0D] dark:text-[#E4E4E7] hover:text-[#E11D2E]"
                  }`}
                >
                  {rubric.label}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Mobile Full Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#0B0B0D] px-4 py-5">
            <p className="text-[10px] font-mono uppercase tracking-[0.12em] text-[#52525B]">
              {todayDate}
            </p>
            <div className="mt-4 divide-y divide-[#E4E4E7] dark:divide-[#27272A] border-y border-[#E4E4E7] dark:border-[#27272A]">
              {RUBRICS.map((rubric) => (
                <Link
                  key={rubric.slug}
                  href={`/rubrik/${rubric.slug}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between py-3.5"
                >
                  <div>
                    <p className="font-display text-sm font-extrabold uppercase tracking-[0.05em]">
                      {rubric.name}
                    </p>
                    <p className="text-xs text-[#52525B] dark:text-[#A1A1AA]">
                      {rubric.shortDesc}
                    </p>
                  </div>
                  <span className="text-xs font-mono text-[#E11D2E]">→</span>
                </Link>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between gap-3">
              <Link
                href="/redaksi"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 bg-[#0B0B0D] dark:bg-white px-4 py-2.5 text-center font-display text-xs font-bold uppercase tracking-[0.08em] text-white dark:text-[#0B0B0D]"
              >
                Masuk Portal Redaksi
              </Link>
              <button
                type="button"
                onClick={toggleTheme}
                className="border border-[#E4E4E7] dark:border-[#27272A] px-3.5 py-2.5 text-xs font-semibold"
              >
                {theme === "dark" ? "Tema Terang" : "Tema Gelap"}
              </button>
            </div>
          </div>
        )}
      </header>

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        articles={articles}
      />
    </>
  );
}

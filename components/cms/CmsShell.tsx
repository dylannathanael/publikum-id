"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowUpRight,
  FilePlus2,
  LayoutList,
  LogOut,
  Moon,
  Sun,
  Users,
} from "lucide-react";
import { PublikumLockup } from "@/components/brand/PublikumLogo";
import { useTheme } from "@/components/providers/ThemeProvider";
import { Profile, UserRole } from "@/lib/types";
import { getRoleLabel } from "@/lib/utils";

interface CmsShellProps {
  profile: Profile;
  isDemoMode: boolean;
  children: React.ReactNode;
}

export function CmsShell({ profile, isDemoMode, children }: CmsShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const [switchingRole, setSwitchingRole] = useState(false);

  const handleLogout = async () => {
    await fetch("/api/cms/session", { method: "DELETE" });
    router.push("/redaksi/login");
    router.refresh();
  };

  const handleDemoRoleSwitch = async (nextRole: UserRole) => {
    setSwitchingRole(true);
    try {
      await fetch("/api/cms/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role: nextRole }),
      });
      router.refresh();
    } finally {
      setSwitchingRole(false);
    }
  };

  const navItems = [
    { href: "/redaksi", label: "Antrean Berita", icon: LayoutList },
    { href: "/redaksi/tulis", label: "Tulis Berita", icon: FilePlus2 },
    ...(profile.role === "pemred"
      ? [{ href: "/redaksi/tim", label: "Tim Redaksi", icon: Users }]
      : []),
  ];

  return (
    <div className="min-h-screen flex flex-col bg-surface text-ink">
      {/* Top Newsroom Utility Bar */}
      <header className="sticky top-0 z-40 border-b border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#0B0B0D]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4">
          {/* Left: Brand + Desk Nav */}
          <div className="flex items-center gap-6 min-w-0">
            <Link href="/redaksi" className="flex items-center gap-2.5 shrink-0">
              <PublikumLockup monogramSize={24} />
              <span className="border-l border-[#E4E4E7] dark:border-[#27272A] pl-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#E11D2E]">
                REDAKSI
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active =
                  item.href === "/redaksi"
                    ? pathname === "/redaksi"
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`inline-flex items-center gap-2 px-3 py-1.5 font-display text-xs font-bold uppercase tracking-[0.06em] transition-colors ${
                      active
                        ? "bg-[#0B0B0D] text-white dark:bg-white dark:text-[#0B0B0D]"
                        : "text-[#52525B] dark:text-[#A1A1AA] hover:text-[#0B0B0D] dark:hover:text-white"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Right: Mode Indicator, Role Switcher (Demo), User Info, Logout */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {isDemoMode ? (
              <div className="hidden sm:flex items-center gap-2 border border-[#E4E4E7] dark:border-[#27272A] bg-[#F4F4F0] dark:bg-[#141418] px-2.5 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#E11D2E]" />
                <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#52525B] dark:text-[#A1A1AA]">
                  Demo:
                </span>
                <select
                  aria-label="Ubah peran demo redaksi"
                  disabled={switchingRole}
                  value={profile.role}
                  onChange={(e) =>
                    handleDemoRoleSwitch(e.target.value as UserRole)
                  }
                  className="bg-transparent font-display text-[11px] font-bold uppercase tracking-[0.05em] focus:outline-none cursor-pointer"
                >
                  <option value="pemred" className="text-[#0B0B0D]">
                    Pemred
                  </option>
                  <option value="editor" className="text-[#0B0B0D]">
                    Editor
                  </option>
                  <option value="wartawan" className="text-[#0B0B0D]">
                    Wartawan
                  </option>
                </select>
              </div>
            ) : (
              <span className="hidden sm:inline-flex items-center gap-1.5 border border-[#E4E4E7] dark:border-[#27272A] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em]">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Supabase Live
              </span>
            )}

            <Link
              href="/"
              className="hidden lg:inline-flex items-center gap-1 text-xs font-medium text-[#52525B] dark:text-[#A1A1AA] hover:text-[#E11D2E] transition-colors"
            >
              Lihat Situs
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Ubah tema"
              className="border border-[#E4E4E7] dark:border-[#27272A] p-1.5 text-[#52525B] hover:text-[#0B0B0D] dark:hover:text-white"
            >
              {theme === "dark" ? (
                <Sun className="h-3.5 w-3.5 text-[#E11D2E]" />
              ) : (
                <Moon className="h-3.5 w-3.5" />
              )}
            </button>

            <div className="hidden xl:flex items-center gap-2 pl-2 border-l border-[#E4E4E7] dark:border-[#27272A]">
              <div className="text-right">
                <p className="font-display text-xs font-bold leading-none">
                  {profile.full_name}
                </p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.06em] text-[#E11D2E]">
                  {getRoleLabel(profile.role)}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              title="Keluar dari Portal Redaksi"
              className="inline-flex items-center gap-1.5 border border-[#E4E4E7] dark:border-[#27272A] px-2.5 py-1.5 text-xs font-semibold text-[#52525B] hover:border-[#E11D2E] hover:text-[#E11D2E] transition-colors"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Keluar</span>
            </button>
          </div>
        </div>

        {/* Mobile CMS Nav Bar */}
        <div className="md:hidden border-t border-[#E4E4E7] dark:border-[#27272A] px-4 py-2 flex items-center justify-between gap-2 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-1">
            {navItems.map((item) => {
              const active =
                item.href === "/redaksi"
                  ? pathname === "/redaksi"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-2.5 py-1 font-display text-[11px] font-bold uppercase tracking-[0.06em] whitespace-nowrap ${
                    active
                      ? "bg-[#E11D2E] text-white"
                      : "text-[#52525B] dark:text-[#A1A1AA]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
          {isDemoMode && (
            <select
              aria-label="Peran demo"
              value={profile.role}
              onChange={(e) => handleDemoRoleSwitch(e.target.value as UserRole)}
              className="border border-[#E4E4E7] dark:border-[#27272A] bg-transparent px-2 py-1 font-mono text-[10px] uppercase"
            >
              <option value="pemred" className="text-[#0B0B0D]">
                Pemred
              </option>
              <option value="editor" className="text-[#0B0B0D]">
                Editor
              </option>
              <option value="wartawan" className="text-[#0B0B0D]">
                Wartawan
              </option>
            </select>
          )}
        </div>
      </header>

      <main className="flex-1">{children}</main>
    </div>
  );
}

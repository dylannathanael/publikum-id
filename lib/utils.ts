import { RubricName, RubricSlug, RUBRIC_BY_NAME, UserRole } from "./types";

const INDONESIAN_DAYS = [
  "Minggu",
  "Senin",
  "Selasa",
  "Rabu",
  "Kamis",
  "Jumat",
  "Sabtu",
];

const INDONESIAN_MONTHS = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

const INDONESIAN_MONTHS_SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Agu",
  "Sep",
  "Okt",
  "Nov",
  "Des",
];

export function formatIndonesianFullDate(dateInput: Date | string = new Date()): string {
  const date = typeof dateInput === "string" ? new Date(dateInput) : dateInput;
  if (Number.isNaN(date.getTime())) return "Rabu, 23 Desember 2026";
  // Convert to WIB (UTC+7) cleanly
  const wib = new Date(date.getTime() + 7 * 60 * 60 * 1000);
  const day = INDONESIAN_DAYS[wib.getUTCDay()];
  const d = wib.getUTCDate();
  const month = INDONESIAN_MONTHS[wib.getUTCMonth()];
  const year = wib.getUTCFullYear();
  return `${day}, ${d} ${month} ${year}`;
}

export function formatArticleDate(dateInput: string | null): string {
  if (!dateInput) return "Belum terbit";
  const date = new Date(dateInput);
  if (Number.isNaN(date.getTime())) return "23 Des 2026";
  const wib = new Date(date.getTime() + 7 * 60 * 60 * 1000);
  const d = wib.getUTCDate();
  const month = INDONESIAN_MONTHS_SHORT[wib.getUTCMonth()];
  const year = wib.getUTCFullYear();
  const hh = String(wib.getUTCHours()).padStart(2, "0");
  const mm = String(wib.getUTCMinutes()).padStart(2, "0");
  return `${d} ${month} ${year} • ${hh}.${mm} WIB`;
}

export function formatShortTime(dateInput: string | null): string {
  if (!dateInput) return "Draft";
  const date = new Date(dateInput);
  if (Number.isNaN(date.getTime())) return "Baru saja";
  const wib = new Date(date.getTime() + 7 * 60 * 60 * 1000);
  const hh = String(wib.getUTCHours()).padStart(2, "0");
  const mm = String(wib.getUTCMinutes()).padStart(2, "0");
  return `${hh}.${mm} WIB`;
}

export function isBreakingActive(
  publishedAt: string | null | undefined,
  isBreaking: boolean
): boolean {
  if (!isBreaking || !publishedAt) return false;
  const ts = new Date(publishedAt).getTime();
  if (Number.isNaN(ts)) return false;
  const ageMs = Date.now() - ts;
  return ageMs >= 0 && ageMs < 24 * 60 * 60 * 1000;
}

export function estimateReadingTime(markdown: string): number {
  const cleaned = markdown
    .replace(/[#>*_`~[\]()]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!cleaned) return 1;
  const words = cleaned.split(" ").length;
  return Math.max(1, Math.ceil(words / 210));
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 96);
}

export function getRubricSlug(rubric: RubricName): RubricSlug {
  return RUBRIC_BY_NAME[rubric]?.slug ?? "nasional";
}

export function isMonochromeRubric(rubric: RubricName): boolean {
  return rubric === "KRONIK" || rubric === "OPINI";
}

export function getRoleLabel(role: UserRole): string {
  switch (role) {
    case "pemred":
      return "Pemimpin Redaksi";
    case "editor":
      return "Editor Desk";
    case "wartawan":
      return "Wartawan";
  }
}

export function getStatusLabel(status: string): string {
  switch (status) {
    case "published":
      return "Terbit";
    case "in_review":
      return "Menunggu Review";
    case "draft":
      return "Draft";
    case "archived":
      return "Arsip";
    default:
      return status;
  }
}

export function stripMarkdown(markdown: string): string {
  return markdown
    .replace(/!\[.*?\]\(.*?\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/^>\s?/gm, "")
    .replace(/[*_`~]/g, "")
    .replace(/\n+/g, " ")
    .trim();
}

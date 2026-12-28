import { MOCK_ARTICLES, MOCK_PROFILES } from "./mock-articles";
import { Article, Profile, RubricName, RubricSlug, RUBRIC_BY_SLUG } from "./types";

/**
 * Static-export compatible data layer for Cloudflare Pages (Rp0 hosting).
 * At build time, fetches all `status = 'published'` articles directly from Supabase
 * (when configured) and merges them ahead of the local seed articles so every
 * published story gets full static HTML, OpenGraph, JSON-LD, RSS, and sitemap entries.
 */

const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL &&
  /^https?:\/\//i.test(process.env.NEXT_PUBLIC_SUPABASE_URL) &&
  !process.env.NEXT_PUBLIC_SUPABASE_URL.includes("your-project-ref")
    ? process.env.NEXT_PUBLIC_SUPABASE_URL.replace(/\/$/, "")
    : null;

const SUPABASE_ANON_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
  !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY.includes("your-supabase-anon-key")
    ? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY.trim()
    : null;

let cachedPublishedPromise: Promise<Article[]> | null = null;

function normalizeSupabaseArticle(row: Record<string, unknown>): Article {
  const defaultAuthor = MOCK_PROFILES[0];
  const rawAuthor = row.author as Partial<Profile> | null | undefined;
  const author: Profile = {
    id: String(rawAuthor?.id || row.author_id || defaultAuthor.id),
    full_name: String(rawAuthor?.full_name || "Tim Redaksi PUBLIKUM"),
    email: String(rawAuthor?.email || defaultAuthor.email),
    avatar_url: String(rawAuthor?.avatar_url || ""),
    role: (rawAuthor?.role as Profile["role"]) || "wartawan",
    bio: String(rawAuthor?.bio || ""),
    created_at: String(rawAuthor?.created_at || row.created_at || new Date().toISOString()),
  };

  return {
    id: String(row.id),
    slug: String(row.slug),
    title: String(row.title),
    deck: String(row.deck || ""),
    rubric: (row.rubric as RubricName) || "NASIONAL",
    status: (row.status as Article["status"]) || "published",
    is_breaking: Boolean(row.is_breaking),
    is_featured: Boolean(row.is_featured),
    cover_image_url: String(row.cover_image_url || ""),
    cover_image_caption: String(row.cover_image_caption || ""),
    cover_image_credit: String(row.cover_image_credit || "Redaksi PUBLIKUM"),
    summary_points: Array.isArray(row.summary_points) ? (row.summary_points as string[]) : [],
    timeline_events: Array.isArray(row.timeline_events) ? (row.timeline_events as Article["timeline_events"]) : [],
    sources: Array.isArray(row.sources) ? (row.sources as Article["sources"]) : [],
    content_markdown: String(row.content_markdown || ""),
    tags: Array.isArray(row.tags) ? (row.tags as string[]) : [],
    author_id: String(row.author_id || author.id),
    editor_id: row.editor_id ? String(row.editor_id) : null,
    author,
    editor: author,
    published_at: row.published_at ? String(row.published_at) : null,
    created_at: String(row.created_at || new Date().toISOString()),
    updated_at: String(row.updated_at || row.published_at || new Date().toISOString()),
  };
}

async function fetchPublishedFromSupabase(): Promise<Article[]> {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) return [];
  try {
    const endpoint =
      `${SUPABASE_URL}/rest/v1/articles` +
      `?status=eq.published` +
      `&select=*,author:profiles!author_id(id,full_name,avatar_url,role,bio,created_at)` +
      `&order=published_at.desc.nullslast`;
    const res = await fetch(endpoint, {
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      },
      cache: "force-cache",
    });
    if (!res.ok) return [];
    const rows = (await res.json()) as Record<string, unknown>[];
    if (!Array.isArray(rows)) return [];
    return rows.map(normalizeSupabaseArticle);
  } catch {
    return [];
  }
}

export async function getPublishedArticles(): Promise<Article[]> {
  if (!cachedPublishedPromise) {
    cachedPublishedPromise = (async () => {
      const live = await fetchPublishedFromSupabase();
      const seed = MOCK_ARTICLES.filter((a) => a.status === "published");
      const seen = new Set<string>();
      const merged: Article[] = [];

      for (const art of [...live, ...seed]) {
        if (seen.has(art.slug)) continue;
        seen.add(art.slug);
        merged.push(art);
      }

      return merged.sort((a, b) => {
        const timeA = new Date(a.published_at || a.updated_at).getTime();
        const timeB = new Date(b.published_at || b.updated_at).getTime();
        return timeB - timeA;
      });
    })();
  }
  return cachedPublishedPromise;
}

export async function getPublishedArticleBySlug(
  slug: string
): Promise<Article | null> {
  const all = await getPublishedArticles();
  return all.find((a) => a.slug === slug) ?? null;
}

export async function getPublishedArticlesByRubricSlug(
  rubricSlug: string
): Promise<{ rubricName: RubricName | null; articles: Article[] }> {
  const meta = RUBRIC_BY_SLUG[rubricSlug as RubricSlug];
  if (!meta) return { rubricName: null, articles: [] };
  const all = await getPublishedArticles();
  return {
    rubricName: meta.name,
    articles: all.filter((a) => a.rubric === meta.name),
  };
}

export async function getCmsArticles(): Promise<Article[]> {
  return [...MOCK_ARTICLES];
}

export async function getCmsArticleById(id: string): Promise<Article | null> {
  return MOCK_ARTICLES.find((a) => a.id === id) ?? null;
}

export async function getCmsProfiles(): Promise<Profile[]> {
  return [...MOCK_PROFILES];
}

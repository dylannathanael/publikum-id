"use client";

import { MOCK_PROFILES } from "./mock-articles";
import type { Article, Profile, RubricName } from "./types";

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

export function normalizeLiveArticle(row: Record<string, unknown>): Article {
  const defaultAuthor = MOCK_PROFILES[0];
  const rawAuthor = row.author as Partial<Profile> | null | undefined;
  const author: Profile = {
    id: String(rawAuthor?.id || row.author_id || defaultAuthor.id),
    full_name: String(rawAuthor?.full_name || "Tim Redaksi PUBLIKUM"),
    email: String(rawAuthor?.email || defaultAuthor.email),
    avatar_url: String(rawAuthor?.avatar_url || ""),
    role: (rawAuthor?.role as Profile["role"]) || "wartawan",
    bio: String(rawAuthor?.bio || ""),
    created_at: String(
      rawAuthor?.created_at || row.created_at || new Date().toISOString()
    ),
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
    summary_points: Array.isArray(row.summary_points)
      ? (row.summary_points as string[])
      : [],
    timeline_events: Array.isArray(row.timeline_events)
      ? (row.timeline_events as Article["timeline_events"])
      : [],
    sources: Array.isArray(row.sources)
      ? (row.sources as Article["sources"])
      : [],
    content_markdown: String(row.content_markdown || ""),
    tags: Array.isArray(row.tags) ? (row.tags as string[]) : [],
    author_id: String(row.author_id || author.id),
    editor_id: row.editor_id ? String(row.editor_id) : null,
    author,
    editor: author,
    published_at: row.published_at ? String(row.published_at) : null,
    created_at: String(row.created_at || new Date().toISOString()),
    updated_at: String(
      row.updated_at || row.published_at || new Date().toISOString()
    ),
  };
}

export async function fetchLivePublishedArticles(): Promise<Article[]> {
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
      cache: "no-store",
    });
    if (!res.ok) return [];
    const rows = (await res.json()) as Record<string, unknown>[];
    return Array.isArray(rows) ? rows.map(normalizeLiveArticle) : [];
  } catch {
    return [];
  }
}

export async function fetchLiveArticleBySlug(
  slug: string
): Promise<Article | null> {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY || !slug) return null;
  try {
    const endpoint =
      `${SUPABASE_URL}/rest/v1/articles` +
      `?slug=eq.${encodeURIComponent(slug)}` +
      `&status=eq.published` +
      `&select=*,author:profiles!author_id(id,full_name,avatar_url,role,bio,created_at)` +
      `&limit=1`;
    const res = await fetch(endpoint, {
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      },
      cache: "no-store",
    });
    if (!res.ok) return null;
    const rows = (await res.json()) as Record<string, unknown>[];
    if (!Array.isArray(rows) || rows.length === 0) return null;
    return normalizeLiveArticle(rows[0]);
  } catch {
    return null;
  }
}

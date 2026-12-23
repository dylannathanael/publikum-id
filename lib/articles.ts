import { MOCK_ARTICLES, MOCK_PROFILES } from "./mock-articles";
import { Article, Profile, RubricName, RubricSlug, RUBRIC_BY_SLUG } from "./types";

/**
 * Static-export compatible data layer for Cloudflare Pages (Rp0 hosting).
 * At build time, generates all public pages from verified seed articles.
 * Inside /redaksi, the client uses Supabase Browser Client (when configured)
 * or localStorage Demo Mode without requiring a Node.js backend server.
 */

export async function getPublishedArticles(): Promise<Article[]> {
  return MOCK_ARTICLES.filter((a) => a.status === "published").sort((a, b) => {
    const timeA = new Date(a.published_at || a.updated_at).getTime();
    const timeB = new Date(b.published_at || b.updated_at).getTime();
    return timeB - timeA;
  });
}

export async function getPublishedArticleBySlug(
  slug: string
): Promise<Article | null> {
  const art = MOCK_ARTICLES.find(
    (a) => a.slug === slug && a.status === "published"
  );
  return art ?? null;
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

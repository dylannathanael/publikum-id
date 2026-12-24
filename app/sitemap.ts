import type { MetadataRoute } from "next";
import { getPublishedArticles } from "@/lib/articles";
import { RUBRICS } from "@/lib/types";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://publikum.id";
  const articles = await getPublishedArticles();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${siteUrl}/`,
      lastModified: new Date(),
      changeFrequency: "hourly",
      priority: 1,
    },
    {
      url: `${siteUrl}/tentang/`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteUrl}/profil/`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${siteUrl}/pedoman-media-siber/`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${siteUrl}/kebijakan-koreksi/`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${siteUrl}/hak-jawab/`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${siteUrl}/kontak/`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    ...RUBRICS.map((r) => ({
      url: `${siteUrl}/rubrik/${r.slug}/`,
      lastModified: new Date(),
      changeFrequency: "hourly" as const,
      priority: 0.85,
    })),
  ];

  const articleRoutes: MetadataRoute.Sitemap = articles.map((art) => ({
    url: `${siteUrl}/berita/${art.slug}/`,
    lastModified: new Date(art.updated_at || art.published_at || Date.now()),
    changeFrequency: "daily",
    priority: 0.9,
  }));

  return [...staticRoutes, ...articleRoutes];
}

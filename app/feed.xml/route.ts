import { getPublishedArticles } from "@/lib/articles";

export const dynamic = "force-static";

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://publikum.id").replace(/\/$/, "");
  const articles = await getPublishedArticles();

  const items = articles
    .slice(0, 30)
    .map((art) => {
      const link = `${siteUrl}/berita/${art.slug}/`;
      const pubDate = new Date(art.published_at || art.created_at).toUTCString();
      const imageUrl = art.cover_image_url.startsWith("http")
        ? art.cover_image_url
        : `${siteUrl}${art.cover_image_url}`;
      return `    <item>
      <title>${escapeXml(art.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${pubDate}</pubDate>
      <category>${escapeXml(art.rubric)}</category>
      <description>${escapeXml(art.deck)}</description>
      <enclosure url="${escapeXml(imageUrl)}" type="image/jpeg" />
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>PUBLIKUM — Berita Terverifikasi &amp; Konteks Tajam</title>
    <link>${siteUrl}/</link>
    <description>Ruang berita digital Indonesia untuk Gen Z &amp; Milenial. Liputan Nasional, Kapital, Kronik, Urban &amp; Tech, dan Opini.</description>
    <language>id-ID</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${siteUrl}/feed.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}

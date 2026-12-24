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

  // Google News sitemap: include recent articles (last 48h, or latest 12 so static builds stay populated)
  const twoDaysAgo = Date.now() - 48 * 60 * 60 * 1000;
  const recent = articles.filter(
    (a) => new Date(a.published_at || a.created_at).getTime() >= twoDaysAgo
  );
  const selected = recent.length > 0 ? recent : articles.slice(0, 12);

  const urls = selected
    .map((art) => {
      const loc = `${siteUrl}/berita/${art.slug}/`;
      const pubDate = new Date(art.published_at || art.created_at).toISOString();
      const keywords = [art.rubric, ...(art.tags || [])].slice(0, 8).join(", ");
      return `  <url>
    <loc>${escapeXml(loc)}</loc>
    <news:news>
      <news:publication>
        <news:name>PUBLIKUM</news:name>
        <news:language>id</news:language>
      </news:publication>
      <news:publication_date>${pubDate}</news:publication_date>
      <news:title>${escapeXml(art.title)}</news:title>
      <news:keywords>${escapeXml(keywords)}</news:keywords>
    </news:news>
  </url>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${urls}
</urlset>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=1800",
    },
  });
}

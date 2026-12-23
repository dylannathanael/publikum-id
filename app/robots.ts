import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://publikum.id";
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/redaksi", "/redaksi/*", "/api/cms/*"],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}

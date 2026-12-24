import type { Metadata, Viewport } from "next";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import "./globals.css";

const GOOGLE_FONTS_URL =
  "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Newsreader:ital,wght@0,400;0,500;0,600;1,400;1,500;1,600&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://publikum.id";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#0B0B0D" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "PUBLIKUM — Berita Terverifikasi & Konteks Tajam",
    template: "%s | PUBLIKUM",
  },
  description:
    "PUBLIKUM (publikum.id) adalah ruang berita digital modern Indonesia untuk Gen Z & Milenial. Liputan Nasional, Kapital, Kronik, Urban & Tech, dan Opini.",
  manifest: "/manifest.webmanifest",
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": [
        { url: "/feed.xml", title: "PUBLIKUM RSS Feed" },
      ],
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: siteUrl,
    siteName: "PUBLIKUM",
    title: "PUBLIKUM — Berita Terverifikasi & Konteks Tajam",
    description:
      "Ruang berita digital independen Indonesia dengan jurnalisme visual modern dan disiplin verifikasi.",
    images: [
      {
        url: "/images/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "PUBLIKUM — Berita Terverifikasi & Konteks Tajam",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@publikum_id",
    title: "PUBLIKUM — Berita Terverifikasi & Konteks Tajam",
    description:
      "Ruang berita digital independen Indonesia dengan jurnalisme visual modern dan disiplin verifikasi.",
    images: ["/images/og-default.jpg"],
  },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "NewsMediaOrganization",
      "@id": `${siteUrl}/#organization`,
      name: "PUBLIKUM",
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/icon-512.png`,
        width: 512,
        height: 512,
      },
      sameAs: ["https://instagram.com/publikum.id", "https://x.com/publikum_id"],
      publishingPrinciples: `${siteUrl}/pedoman-media-siber/`,
      correctionsPolicy: `${siteUrl}/kebijakan-koreksi/`,
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "PUBLIKUM",
      inLanguage: "id-ID",
      publisher: { "@id": `${siteUrl}/#organization` },
    },
  ],
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('publikum-theme');
    if (saved === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link rel="stylesheet" href={GOOGLE_FONTS_URL} />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-surface text-ink font-sans antialiased">
        <a
          href="#konten-utama"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-[#E11D2E] focus:text-white focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:uppercase focus:tracking-wider"
        >
          Lewati ke konten utama
        </a>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}

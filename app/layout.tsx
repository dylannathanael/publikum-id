import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import "./globals.css";

const newsreader = localFont({
  src: [
    {
      path: "./fonts/newsreader-latin-wght-normal.woff2",
      weight: "200 800",
      style: "normal",
    },
    {
      path: "./fonts/newsreader-latin-wght-italic.woff2",
      weight: "200 800",
      style: "italic",
    },
  ],
  variable: "--font-newsreader",
  display: "swap",
  fallback: ["Georgia", "serif"],
});

const inter = localFont({
  src: "./fonts/inter-latin-wght-normal.woff2",
  weight: "100 900",
  style: "normal",
  variable: "--font-inter",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

const plusJakarta = localFont({
  src: "./fonts/plus-jakarta-sans-latin-wght-normal.woff2",
  weight: "200 800",
  style: "normal",
  variable: "--font-plus-jakarta",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://publikum.id";
const isProduction =
  process.env.NEXT_PUBLIC_SITE_ENV === "production" &&
  !siteUrl.includes(".pages.dev");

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
  robots: isProduction
    ? {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-image-preview": "large",
          "max-snippet": -1,
          "max-video-preview": -1,
        },
      }
    : {
        index: false,
        follow: false,
        googleBot: {
          index: false,
          follow: false,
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
    <html
      lang="id"
      suppressHydrationWarning
      className={`${newsreader.variable} ${inter.variable} ${plusJakarta.variable} h-full`}
    >
      <head>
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

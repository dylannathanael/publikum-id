import type { Metadata } from "next";
import { Inter, Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://publikum.id";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "PUBLIKUM — Berita Terverifikasi, Konteks Tajam, Visual Modern",
    template: "%s | PUBLIKUM",
  },
  description:
    "PUBLIKUM (publikum.id) adalah ruang berita digital modern Indonesia untuk Gen Z & Milenial. Liputan Nasional, Kapital, Kronik, Urban & Tech, dan Opini.",
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "PUBLIKUM",
    title: "PUBLIKUM — Berita Terverifikasi, Konteks Tajam",
    description:
      "Ruang berita digital independen Indonesia dengan jurnalisme visual modern dan disiplin verifikasi.",
  },
  twitter: {
    card: "summary_large_image",
    site: "@publikum_id",
  },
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
      className={`${plusJakarta.variable} ${inter.variable} ${newsreader.variable} h-full`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-surface text-ink font-sans antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}

import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock } from "lucide-react";
import { PublicShell } from "@/components/layout/PublicShell";
import { ReadingProgressBar } from "@/components/article/ReadingProgressBar";
import {
  ArticleShareBar,
  SmartBrevityBox,
} from "@/components/article/ArticleInteractions";
import { KronikTimeline } from "@/components/article/KronikTimeline";
import { MarkdownRenderer } from "@/components/article/MarkdownRenderer";
import { EditorialAdSlot } from "@/components/ads/EditorialAdSlot";
import { EditorialImage } from "@/components/media/EditorialImage";
import {
  getPublishedArticleBySlug,
  getPublishedArticles,
} from "@/lib/articles";
import {
  estimateReadingTime,
  formatArticleDate,
  getRoleLabel,
  getRubricSlug,
  isMonochromeRubric,
} from "@/lib/utils";

export async function generateStaticParams() {
  const articles = await getPublishedArticles();
  return articles.map((article) => ({ slug: article.slug }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getPublishedArticleBySlug(slug);
  if (!article) {
    return { title: "Artikel Tidak Ditemukan" };
  }

  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://publikum.id").replace(/\/$/, "");
  const absImg = article.cover_image_url
    ? article.cover_image_url.startsWith("http")
      ? article.cover_image_url
      : `${siteUrl}${article.cover_image_url}`
    : `${siteUrl}/images/og-default.jpg`;

  return {
    title: article.title,
    description: article.deck,
    alternates: {
      canonical: `/berita/${article.slug}/`,
    },
    openGraph: {
      type: "article",
      url: `${siteUrl}/berita/${article.slug}/`,
      title: article.title,
      description: article.deck,
      publishedTime: article.published_at ?? article.created_at,
      modifiedTime: article.updated_at,
      authors: [article.author.full_name],
      section: article.rubric,
      tags: article.tags,
      images: [
        {
          url: absImg,
          alt: article.cover_image_caption || article.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.deck,
      images: [absImg],
    },
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = await getPublishedArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const allPublished = await getPublishedArticles();
  const relatedSameRubric = allPublished.filter(
    (a) => a.slug !== article.slug && a.rubric === article.rubric
  );
  const relatedOther = allPublished.filter(
    (a) => a.slug !== article.slug && a.rubric !== article.rubric
  );
  const relatedArticles = [...relatedSameRubric, ...relatedOther].slice(0, 3);
  const inlineBacaJuga = relatedArticles[0] ?? null;

  const readingMinutes = estimateReadingTime(article.content_markdown);
  const isMono = isMonochromeRubric(article.rubric);
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://publikum.id").replace(/\/$/, "");
  const absImg = article.cover_image_url
    ? article.cover_image_url.startsWith("http")
      ? article.cover_image_url
      : `${siteUrl}${article.cover_image_url}`
    : `${siteUrl}/images/og-default.jpg`;

  // JSON-LD NewsArticle + BreadcrumbList Schema
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "NewsArticle",
        headline: article.title,
        description: article.deck,
        image: [absImg],
        datePublished: article.published_at ?? article.created_at,
        dateModified: article.updated_at || article.published_at || article.created_at,
        articleSection: article.rubric,
        keywords: article.tags.join(", "),
        inLanguage: "id-ID",
        author: {
          "@type": "Organization",
          name: article.author.full_name,
          url: `${siteUrl}/profil/`,
        },
        publisher: {
          "@type": "NewsMediaOrganization",
          name: "PUBLIKUM",
          url: siteUrl,
          logo: {
            "@type": "ImageObject",
            url: `${siteUrl}/icon-512.png`,
            width: 512,
            height: 512,
          },
        },
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": `${siteUrl}/berita/${article.slug}/`,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Beranda",
            item: `${siteUrl}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: article.rubric,
            item: `${siteUrl}/rubrik/${getRubricSlug(article.rubric)}/`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: article.title,
            item: `${siteUrl}/berita/${article.slug}/`,
          },
        ],
      },
    ],
  };

  return (
    <PublicShell>
      <ReadingProgressBar />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="pb-16">
        {/* Top Breadcrumb Strip */}
        <div className="border-b border-[#E4E4E7] dark:border-[#27272A]">
          <div className="mx-auto max-w-[1100px] px-4 sm:px-6 py-3.5 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2 font-mono uppercase tracking-[0.08em]">
              <Link
                href="/"
                className="inline-flex items-center gap-1 text-[#52525B] dark:text-[#A1A1AA] hover:text-[#0B0B0D] dark:hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Beranda
              </Link>
              <span className="text-[#52525B]">/</span>
              <Link
                href={`/rubrik/${getRubricSlug(article.rubric)}`}
                className="text-[#E11D2E] font-bold hover:underline"
              >
                {article.rubric}
              </Link>
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#52525B] dark:text-[#A1A1AA]">
              <Clock className="h-3.5 w-3.5 text-[#E11D2E]" />
              Estimasi {readingMinutes} menit baca
            </span>
          </div>
        </div>

        {/* Article Header */}
        <header className="mx-auto max-w-[920px] px-4 sm:px-6 pt-8 sm:pt-12">
          <div className="flex items-center gap-2.5">
            <Link
              href={`/rubrik/${getRubricSlug(article.rubric)}`}
              className="bg-[#E11D2E] px-2.5 py-1 font-display text-[11px] font-extrabold uppercase tracking-[0.12em] text-white"
            >
              {article.rubric}
            </Link>
            {article.is_breaking && (
              <span className="inline-flex items-center gap-1.5 border border-[#E11D2E] px-2 py-0.5 font-display text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#E11D2E]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#E11D2E] live-dot-pulse" />
                Breaking
              </span>
            )}
          </div>

          <h1
            className={`mt-5 text-3xl sm:text-5xl font-extrabold leading-[1.09] tracking-[-0.03em] ${
              article.rubric === "OPINI"
                ? "font-editorial italic font-semibold tracking-[-0.015em]"
                : "font-display"
            }`}
          >
            {article.title}
          </h1>

          <p className="mt-5 font-editorial italic text-xl sm:text-[1.4rem] leading-[1.45] text-[#52525B] dark:text-[#A1A1AA]">
            {article.deck}
          </p>

          {/* Author Metadata + 1-Click Share Bar */}
          <div className="mt-8 py-5 border-y border-[#E4E4E7] dark:border-[#27272A] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="flex items-center gap-3.5">
              {article.author.avatar_url ? (
                <img
                  src={article.author.avatar_url}
                  alt={article.author.full_name}
                  className="h-11 w-11 object-cover border border-[#E4E4E7] dark:border-[#27272A] editorial-photo-bw"
                />
              ) : (
                <div className="h-11 w-11 bg-[#0B0B0D] text-white flex items-center justify-center font-display font-bold text-sm">
                  {article.author.full_name.slice(0, 2).toUpperCase()}
                </div>
              )}
              <div>
                <p className="font-display text-sm font-bold leading-tight">
                  {article.author.full_name}
                  <span className="ml-2 font-mono text-[10px] font-normal uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA]">
                    • {getRoleLabel(article.author.role)}
                  </span>
                </p>
                <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 font-mono text-xs text-[#52525B] dark:text-[#A1A1AA]">
                  <time dateTime={article.published_at ?? article.created_at}>
                    Terbit {formatArticleDate(article.published_at)}
                  </time>
                  {article.updated_at &&
                    article.updated_at !== article.published_at && (
                      <time dateTime={article.updated_at} className="text-[#E11D2E]">
                        • Diperbarui {formatArticleDate(article.updated_at)}
                      </time>
                    )}
                </div>
              </div>
            </div>

            <ArticleShareBar title={article.title} slug={article.slug} />
          </div>
        </header>

        {/* Full-Width Hero Editorial Photo with Mandatory Caption & Credit */}
        {article.cover_image_url && (
          <figure className="mx-auto max-w-[1100px] px-4 sm:px-6 mt-8">
            <div className="overflow-hidden border border-[#E4E4E7] dark:border-[#27272A] bg-[#F4F4F0] dark:bg-[#141418] aspect-[16/9]">
              <EditorialImage
                src={article.cover_image_url}
                alt={article.cover_image_caption || article.title}
                priority
                className={`h-full w-full object-cover ${
                  isMono ? "editorial-photo-bw" : "editorial-photo"
                }`}
              />
            </div>
            <figcaption className="mt-3 pb-4 border-b border-[#E4E4E7] dark:border-[#27272A] flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
              <span>{article.cover_image_caption}</span>
              <span className="shrink-0 font-mono font-medium text-[#0B0B0D] dark:text-[#E4E4E7]">
                Foto: {article.cover_image_credit || "Dokumentasi Redaksi"}
              </span>
            </figcaption>
          </figure>
        )}

        {/* Main Reading Column (max-w-[68ch]) */}
        <div className="mx-auto max-w-[720px] px-4 sm:px-6 mt-6">
          {/* Smart Brevity Box: Intinya dalam 30 Detik */}
          <SmartBrevityBox points={article.summary_points} />

          {/* Dedicated KRONIK Timeline Renderer */}
          {article.rubric === "KRONIK" && (
            <KronikTimeline events={article.timeline_events} />
          )}

          {/* Body Narrative */}
          <div className="max-w-[68ch]">
            <MarkdownRenderer
              content={article.content_markdown}
              relatedInline={inlineBacaJuga}
            />
          </div>

          {/* Calm In-Article Partner Space */}
          <EditorialAdSlot variant="in-article" slotId="ARTICLE-BODY-01" />

          {/* Primary Sources & References */}
          {article.sources && article.sources.length > 0 && (
            <section
              aria-label="Sumber Primer"
              className="mt-10 border border-[#E4E4E7] dark:border-[#27272A] bg-[#F4F4F0]/60 dark:bg-[#111114] p-5"
            >
              <h2 className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#E11D2E] mb-3">
                Sumber &amp; Referensi
              </h2>
              <ul className="space-y-2 text-sm">
                {article.sources.map((src) => (
                  <li key={src.url} className="flex items-start gap-2">
                    <span className="text-[#E11D2E] font-bold">•</span>
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0B0B0D] dark:text-[#F8F8F6] underline decoration-[#E4E4E7] dark:decoration-[#27272A] hover:decoration-[#E11D2E] underline-offset-4 transition-colors"
                    >
                      {src.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Tags */}
          {article.tags.length > 0 && (
            <div className="mt-10 pt-6 border-t border-[#E4E4E7] dark:border-[#27272A] flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#52525B] dark:text-[#A1A1AA] mr-2">
                Topik:
              </span>
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="border border-[#E4E4E7] dark:border-[#27272A] bg-[#F4F4F0] dark:bg-[#141418] px-3 py-1 font-mono text-[11px] text-[#0B0B0D] dark:text-[#E4E4E7]"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* Author Bio Card */}
          <div className="mt-8 border border-[#E4E4E7] dark:border-[#27272A] bg-[#F4F4F0] dark:bg-[#141418] p-6 flex items-start gap-4">
            {article.author.avatar_url && (
              <img
                src={article.author.avatar_url}
                alt={article.author.full_name}
                className="h-14 w-14 object-cover editorial-photo-bw border border-[#E4E4E7] dark:border-[#27272A] shrink-0"
              />
            )}
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#E11D2E] font-semibold">
                {getRoleLabel(article.author.role)}
              </p>
              <h3 className="mt-0.5 font-display text-base font-extrabold">
                {article.author.full_name}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                {article.author.bio ||
                  "Jurnalis PUBLIKUM yang berfokus pada peliputan berbasis data dan verifikasi lapangan."}
              </p>
            </div>
          </div>
        </div>

        {/* Related Articles Grid */}
        {relatedArticles.length > 0 && (
          <section className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 mt-16 pt-10 border-t border-[#0B0B0D] dark:border-white">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-xl sm:text-2xl font-extrabold tracking-[-0.03em]">
                LAPORAN TERKAIT
              </h2>
              <Link
                href={`/rubrik/${getRubricSlug(article.rubric)}`}
                className="font-display text-xs font-bold uppercase tracking-[0.09em] text-[#E11D2E] hover:underline"
              >
                Lihat Rubrik {article.rubric} →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedArticles.map((rel) => (
                <article key={rel.id} className="group">
                  <Link
                    href={`/berita/${rel.slug}`}
                    className="block aspect-[16/10] overflow-hidden border border-[#E4E4E7] dark:border-[#27272A] bg-[#F4F4F0] dark:bg-[#141418]"
                  >
                    <img
                      src={rel.cover_image_url}
                      alt={rel.title}
                      className={`h-full w-full object-cover group-hover:scale-[1.03] ${
                        isMonochromeRubric(rel.rubric)
                          ? "editorial-photo-bw"
                          : "editorial-photo"
                      }`}
                    />
                  </Link>
                  <div className="mt-3 flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.08em]">
                    <span className="font-display font-bold text-[#E11D2E]">
                      {rel.rubric}
                    </span>
                    <span className="text-[#52525B]">•</span>
                    <span className="text-[#52525B] dark:text-[#A1A1AA]">
                      {estimateReadingTime(rel.content_markdown)} mnt baca
                    </span>
                  </div>
                  <Link href={`/berita/${rel.slug}`}>
                    <h3 className="mt-1.5 font-display text-lg font-extrabold leading-[1.2] tracking-[-0.02em] group-hover:text-[#E11D2E] transition-colors">
                      {rel.title}
                    </h3>
                  </Link>
                </article>
              ))}
            </div>
          </section>
        )}
      </article>
    </PublicShell>
  );
}

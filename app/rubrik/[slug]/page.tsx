import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PublicShell } from "@/components/layout/PublicShell";
import { RubricArchiveView } from "@/components/rubric/RubricArchiveView";
import { getPublishedArticlesByRubricSlug } from "@/lib/articles";
import { RUBRICS, RUBRIC_BY_SLUG, RubricSlug } from "@/lib/types";

export function generateStaticParams() {
  return RUBRICS.map((r) => ({ slug: r.slug }));
}

interface RubricPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: RubricPageProps): Promise<Metadata> {
  const { slug } = await params;
  const rubric = RUBRIC_BY_SLUG[slug as RubricSlug];
  if (!rubric) return { title: "Rubrik Tidak Ditemukan" };

  return {
    title: `${rubric.name} — Arsip Liputan`,
    description: rubric.description,
    alternates: { canonical: `/rubrik/${rubric.slug}/` },
  };
}

export default async function RubricPage({ params }: RubricPageProps) {
  const { slug } = await params;
  const rubric = RUBRIC_BY_SLUG[slug as RubricSlug];

  if (!rubric) {
    notFound();
  }

  const { articles } = await getPublishedArticlesByRubricSlug(slug);

  return (
    <PublicShell>
      <RubricArchiveView rubric={rubric} articles={articles} />
    </PublicShell>
  );
}

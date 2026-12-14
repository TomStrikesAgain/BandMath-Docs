import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  SUPPORTED_LOCALES,
  findDocBySlug,
  getLocaleBundle,
  getPrevNextArticles,
} from "@/lib/kb";
import { buildDocArticleJsonLd, buildDocArticleMetadata } from "@/lib/seo";
import { DocArticleClient } from "@/components/DocArticleClient";

export function generateStaticParams() {
  const bundle = getLocaleBundle("en");
  return bundle.articles.map((art) => ({
    slug: art.routeSegments,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = findDocBySlug("en", slug);
  if (!article) return {};
  const availableLocales = SUPPORTED_LOCALES.filter((loc) =>
    Boolean(findDocBySlug(loc, article.routeSegments))
  );
  return buildDocArticleMetadata("en", article, availableLocales);
}

export default async function EnglishDocPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const article = findDocBySlug("en", slug);
  if (!article) {
    notFound();
  }

  const bundle = getLocaleBundle("en");
  const { prev, next } = getPrevNextArticles("en", article.id);
  const jsonLdSchemas = buildDocArticleJsonLd("en", article, bundle.faqPairs);

  return (
    <>
      {jsonLdSchemas.map((schema, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <DocArticleClient
        locale="en"
        article={article}
        categories={bundle.categories}
        rootArticles={bundle.rootArticles}
        prevArticle={prev}
        nextArticle={next}
      />
    </>
  );
}

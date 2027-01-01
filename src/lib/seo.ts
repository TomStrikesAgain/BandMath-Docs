import type { Metadata } from "next";
import type { DocArticle, FaqPair, SupportedLocale } from "./kb";
import { SUPPORTED_LOCALES, buildLocalizedPath } from "./locale";

export const DOCS_BASE_URL = "https://learn.itsbandmath.com";
const DEFAULT_OG_IMAGE = `${DOCS_BASE_URL}/img/logo.png`;
const DEFAULT_DESCRIPTION =
  "Official user guides, interactive workflows, and AI support for BandMath: Merch Stand POS, Multi-Band Closing Room, QR Door Terminals, Bouncer Mode, and Automated Debt Settlement.";

export function buildArticleExcerpt(plainText: string, maxLength = 158): string {
  const normalized = (plainText || "").replace(/\s+/g, " ").trim();
  if (!normalized) return DEFAULT_DESCRIPTION;
  if (normalized.length <= maxLength) return normalized;
  const sliced = normalized.slice(0, maxLength - 3);
  const lastSpace = sliced.lastIndexOf(" ");
  const boundary = lastSpace > 80 ? sliced.slice(0, lastSpace) : sliced;
  return `${boundary.replace(/[,:;.\-–—]+$/, "")}...`;
}

export function resolveOgImageUrl(article: Pick<DocArticle, "screenshots">): string {
  const firstSrc = article.screenshots?.[0]?.src;
  if (!firstSrc) return DEFAULT_OG_IMAGE;
  if (firstSrc.startsWith("http://") || firstSrc.startsWith("https://")) {
    return firstSrc;
  }
  const normalized = firstSrc.startsWith("/") ? firstSrc : `/${firstSrc}`;
  return `${DOCS_BASE_URL}${normalized}`;
}

export function buildDocArticleMetadata(
  locale: SupportedLocale,
  article: DocArticle,
  availableLocales: SupportedLocale[] = SUPPORTED_LOCALES
): Metadata {
  const title = `${article.title} | BandMath Knowledge Base`;
  const description = buildArticleExcerpt(article.plainText);
  const canonicalPath = buildLocalizedPath(locale, article.url);
  const canonicalUrl = `${DOCS_BASE_URL}${canonicalPath}`;
  const ogImage = resolveOgImageUrl(article);

  const languages: Record<string, string> = {};
  for (const loc of availableLocales) {
    languages[loc] = `${DOCS_BASE_URL}${buildLocalizedPath(loc, article.url)}`;
  }
  languages["x-default"] = availableLocales.includes("en")
    ? `${DOCS_BASE_URL}${buildLocalizedPath("en", article.url)}`
    : canonicalUrl;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "BandMath Knowledge Base",
      locale,
      type: "article",
      images: [{ url: ogImage, alt: article.title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export function buildHomeMetadata(
  locale: SupportedLocale,
  hubTitle: string,
  hubSubtitle: string
): Metadata {
  const title =
    locale === "en"
      ? "BandMath Knowledge Base — Touring Math, POS & Closing Room Guides"
      : `${hubTitle} | BandMath Knowledge Base`;
  const description = buildArticleExcerpt(hubSubtitle || DEFAULT_DESCRIPTION);
  const canonicalUrl = `${DOCS_BASE_URL}${buildLocalizedPath(locale, "/")}`;

  const languages: Record<string, string> = {};
  for (const loc of SUPPORTED_LOCALES) {
    languages[loc] = `${DOCS_BASE_URL}${buildLocalizedPath(loc, "/")}`;
  }
  languages["x-default"] = `${DOCS_BASE_URL}/`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "BandMath Knowledge Base",
      locale,
      type: "website",
      images: [{ url: DEFAULT_OG_IMAGE, alt: "BandMath Knowledge Base" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [DEFAULT_OG_IMAGE],
    },
  };
}

export function buildDocArticleJsonLd(
  locale: SupportedLocale,
  article: DocArticle,
  faqPairs?: FaqPair[]
): Array<Record<string, unknown>> {
  const canonicalUrl = `${DOCS_BASE_URL}${buildLocalizedPath(locale, article.url)}`;
  const homeUrl = `${DOCS_BASE_URL}${buildLocalizedPath(locale, "/")}`;
  const description = buildArticleExcerpt(article.plainText);
  const ogImage = resolveOgImageUrl(article);

  const schemas: Array<Record<string, unknown>> = [
    {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: article.title,
      description,
      url: canonicalUrl,
      inLanguage: locale,
      articleSection: article.categoryLabel || "Knowledge Base",
      image: ogImage,
      author: {
        "@type": "Organization",
        name: "BandMath",
        url: "https://itsbandmath.com",
      },
      publisher: {
        "@type": "Organization",
        name: "BandMath",
        url: "https://itsbandmath.com",
        logo: {
          "@type": "ImageObject",
          url: DEFAULT_OG_IMAGE,
        },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "BandMath Knowledge Base",
          item: homeUrl,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: article.title,
          item: canonicalUrl,
        },
      ],
    },
  ];

  if (article.slug.toLowerCase() === "faq" && faqPairs && faqPairs.length > 0) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqPairs.map((pair) => ({
        "@type": "Question",
        name: pair.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: pair.plainText,
        },
      })),
    });
  }

  return schemas;
}

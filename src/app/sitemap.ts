import type { MetadataRoute } from "next";
import {
  SUPPORTED_LOCALES,
  buildLocalizedPath,
  getLocaleBundle,
} from "@/lib/kb";

const BASE_URL = "https://learn.itsbandmath.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/`,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/docs`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];

  for (const locale of SUPPORTED_LOCALES) {
    if (locale !== "en") {
      entries.push({
        url: `${BASE_URL}${buildLocalizedPath(locale, "/")}`,
        changeFrequency: "weekly",
        priority: 0.85,
      });
    }

    const bundle = getLocaleBundle(locale);
    for (const article of bundle.articles) {
      const localizedPath = buildLocalizedPath(locale, article.url);
      entries.push({
        url: `${BASE_URL}${localizedPath}`,
        changeFrequency: "weekly",
        priority: locale === "en" ? 0.8 : 0.7,
      });
    }
  }

  return entries;
}

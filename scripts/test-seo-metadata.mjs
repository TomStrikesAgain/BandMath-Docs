import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { registerHooks } from "node:module";

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === "./locale" && context.parentURL?.endsWith("/src/lib/seo.ts")) {
      return nextResolve("./locale.ts", context);
    }
    return nextResolve(specifier, context);
  },
});

const {
  buildDocArticleJsonLd,
  buildDocArticleMetadata,
  buildHomeMetadata,
} = await import("../src/lib/seo.ts");

const indexPath = new URL("../src/data/kb_search_index.json", import.meta.url);
const kbIndex = JSON.parse(fs.readFileSync(indexPath, "utf8"));

test("EN article generates unique title, description, canonical, 5-locale hreflang + x-default, OG, Twitter, and TechArticle/BreadcrumbList JSON-LD", () => {
  const enArticle = kbIndex.locales.en.articles.find((a) =>
    a.url.includes("Multi_Band_Closing_Room")
  );
  assert.ok(enArticle, "Expected Multi_Band_Closing_Room EN article");

  const meta = buildDocArticleMetadata("en", enArticle, [
    "en",
    "fr",
    "de",
    "es",
    "pl",
  ]);

  assert.equal(meta.title, `${enArticle.title} | BandMath Knowledge Base`);
  assert.ok(typeof meta.description === "string" && meta.description.length > 40);
  assert.equal(
    meta.alternates?.canonical,
    "https://learn.itsbandmath.com/docs/Events_and_Closing_Room/Multi_Band_Closing_Room"
  );
  assert.equal(
    meta.alternates?.languages?.en,
    "https://learn.itsbandmath.com/docs/Events_and_Closing_Room/Multi_Band_Closing_Room"
  );
  assert.equal(
    meta.alternates?.languages?.fr,
    "https://learn.itsbandmath.com/fr/docs/Events_and_Closing_Room/Multi_Band_Closing_Room"
  );
  assert.equal(
    meta.alternates?.languages?.["x-default"],
    "https://learn.itsbandmath.com/docs/Events_and_Closing_Room/Multi_Band_Closing_Room"
  );
  assert.equal(meta.openGraph?.type, "article");
  assert.equal(meta.twitter?.card, "summary_large_image");

  const schemas = buildDocArticleJsonLd("en", enArticle, kbIndex.locales.en.faqPairs);
  assert.equal(schemas.length, 2);
  assert.equal(schemas[0]["@type"], "TechArticle");
  assert.equal(schemas[0].inLanguage, "en");
  assert.equal(schemas[1]["@type"], "BreadcrumbList");
});

test("FR article generates localized canonical, hreflang, and TechArticle JSON-LD", () => {
  const frArticle = kbIndex.locales.fr.articles.find((a) =>
    a.url.includes("Multi_Band_Closing_Room")
  );
  assert.ok(frArticle, "Expected Multi_Band_Closing_Room FR article");

  const meta = buildDocArticleMetadata("fr", frArticle, [
    "en",
    "fr",
    "de",
    "es",
    "pl",
  ]);
  assert.equal(meta.title, `${frArticle.title} | BandMath Knowledge Base`);
  assert.equal(
    meta.alternates?.canonical,
    "https://learn.itsbandmath.com/fr/docs/Events_and_Closing_Room/Multi_Band_Closing_Room"
  );
  assert.equal(
    meta.alternates?.languages?.["x-default"],
    "https://learn.itsbandmath.com/docs/Events_and_Closing_Room/Multi_Band_Closing_Room"
  );

  const schemas = buildDocArticleJsonLd("fr", frArticle, kbIndex.locales.fr.faqPairs);
  assert.equal(schemas[0]["@type"], "TechArticle");
  assert.equal(schemas[0].inLanguage, "fr");
});

test("FAQ article emits FAQPage JSON-LD alongside TechArticle and BreadcrumbList", () => {
  const faqArticle = kbIndex.locales.en.articles.find((a) => a.slug === "FAQ");
  assert.ok(faqArticle, "Expected EN FAQ article");
  const schemas = buildDocArticleJsonLd("en", faqArticle, kbIndex.locales.en.faqPairs);
  assert.equal(schemas.length, 3);
  assert.equal(schemas[2]["@type"], "FAQPage");
  assert.ok(Array.isArray(schemas[2].mainEntity) && schemas[2].mainEntity.length > 5);
});

test("Home metadata emits 5-locale hreflang + x-default", () => {
  const meta = buildHomeMetadata("fr", "Centre d'aide BandMath", "Guides et support.");
  assert.equal(meta.alternates?.canonical, "https://learn.itsbandmath.com/fr");
  assert.equal(meta.alternates?.languages?.["x-default"], "https://learn.itsbandmath.com/");
  assert.equal(meta.alternates?.languages?.pl, "https://learn.itsbandmath.com/pl");
});

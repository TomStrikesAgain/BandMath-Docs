import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { registerHooks } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";
import { buildLocalizedPath, stripLocalePrefix } from "../src/lib/locale.ts";
import {
  extractAuditShotId,
  resolveDocScreenshotUrl,
  toEnglishDocScreenshotFallback,
} from "../src/lib/screenshotCdn.ts";

const srcRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../src");

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === "@/data/kb_search_index.json") {
      return {
        shortCircuit: true,
        url: pathToFileURL(path.join(srcRoot, "data/kb_search_index.json")).href,
      };
    }
    if (specifier.startsWith("@/lib/")) {
      const rel = specifier.slice("@/lib/".length);
      return {
        shortCircuit: true,
        url: pathToFileURL(path.join(srcRoot, "lib", `${rel}.ts`)).href,
      };
    }
    return nextResolve(specifier, context);
  },
  load(url, context, nextLoad) {
    if (url.endsWith(".json")) {
      return {
        format: "module",
        shortCircuit: true,
        source: `export default ${fs.readFileSync(fileURLToPath(url), "utf8")};`,
      };
    }
    if (url.endsWith("/src/lib/kb.ts")) {
      const source = fs
        .readFileSync(fileURLToPath(url), "utf8")
        .replace("  SupportedLocale,", "  type SupportedLocale,");
      return {
        format: "module-typescript",
        shortCircuit: true,
        source,
      };
    }
    return nextLoad(url, context);
  },
});

const { UI_STRINGS } = await import("../src/lib/kb.ts");

test("stripLocalePrefix collapses repeated locale prefixes", () => {
  assert.deepEqual(stripLocalePrefix("/es/es/docs/Troubleshooting/Retroactive_VAT"), {
    locale: "es",
    rest: "/docs/Troubleshooting/Retroactive_VAT",
  });
  assert.deepEqual(stripLocalePrefix("/fr/fr/docs/Settings_and_Preferences/Notifications"), {
    locale: "fr",
    rest: "/docs/Settings_and_Preferences/Notifications",
  });
  assert.deepEqual(stripLocalePrefix("/de/de/docs/Features/Sales_Analyzer"), {
    locale: "de",
    rest: "/docs/Features/Sales_Analyzer",
  });
  assert.deepEqual(stripLocalePrefix("/it/it/docs/Features/Sales_Analyzer"), {
    locale: "it",
    rest: "/docs/Features/Sales_Analyzer",
  });
});

test("buildLocalizedPath is idempotent and never double-prefixes", () => {
  assert.equal(
    buildLocalizedPath("es", "/es/docs/Features/Sales_Analyzer"),
    "/es/docs/Features/Sales_Analyzer"
  );
  assert.equal(
    buildLocalizedPath("fr", "/fr/docs/Settings_and_Preferences/Notifications"),
    "/fr/docs/Settings_and_Preferences/Notifications"
  );
  assert.equal(
    buildLocalizedPath("it", "/it/docs/Features/Sales_Analyzer"),
    "/it/docs/Features/Sales_Analyzer"
  );
  assert.equal(
    buildLocalizedPath("it", "/docs/Features/Sales_Analyzer"),
    "/it/docs/Features/Sales_Analyzer"
  );
  assert.equal(
    buildLocalizedPath("en", "/es/docs/Accept_Payments/Stripe_QR_Codes"),
    "/docs/Accept_Payments/Stripe_QR_Codes"
  );
});

test("resolveDocScreenshotUrl routes FR/ES/DE/PL audit shots to /audit/<locale>/, keeps IT on EN fallback until uploaded, and preserves EN & static assets", () => {
  const enUrl =
    "https://gktdqqfghkmdsgtyzfmt.supabase.co/storage/v1/object/public/events/screenshots/audit/standings_home.png";

  assert.equal(resolveDocScreenshotUrl(enUrl, "en"), enUrl);
  assert.equal(resolveDocScreenshotUrl(enUrl, "it"), enUrl);
  for (const locale of ["fr", "es", "de", "pl"]) {
    const locUrl =
      `https://gktdqqfghkmdsgtyzfmt.supabase.co/storage/v1/object/public/events/screenshots/audit/${locale}/standings_home.png`;
    assert.equal(resolveDocScreenshotUrl(enUrl, locale), locUrl);
    assert.equal(resolveDocScreenshotUrl(locUrl, locale), locUrl);
  }
  for (const locale of ["fr", "es", "de", "pl", "it"]) {
    assert.equal(
      resolveDocScreenshotUrl("/doc-assets/shared/Billing_and_Account/pricing-tiers-upgrade.png", locale),
      "/doc-assets/shared/Billing_and_Account/pricing-tiers-upgrade.png"
    );
  }
});

test("extractAuditShotId matches both EN and localized /audit/<lang>/ paths and toEnglishDocScreenshotFallback strips locale", () => {
  const enUrl =
    "https://gktdqqfghkmdsgtyzfmt.supabase.co/storage/v1/object/public/events/screenshots/audit/band_standings.png";

  assert.equal(extractAuditShotId(enUrl), "band_standings");
  assert.equal(toEnglishDocScreenshotFallback(enUrl), enUrl);
  for (const locale of ["fr", "es", "de", "pl", "it"]) {
    const locUrl =
      `https://gktdqqfghkmdsgtyzfmt.supabase.co/storage/v1/object/public/events/screenshots/audit/${locale}/band_standings.png`;
    assert.equal(extractAuditShotId(locUrl), "band_standings");
    assert.equal(toEnglishDocScreenshotFallback(locUrl), enUrl);
  }
});

test("UI_STRINGS shares identical non-empty keys across all 6 locales and KbLandingClient has no hardcoded Read Full FAQ", () => {
  const locales = ["en", "fr", "de", "es", "pl", "it"];
  const enKeys = Object.keys(UI_STRINGS.en).sort();
  assert.ok(enKeys.includes("readFullFaqCta"), "Expected readFullFaqCta in UI_STRINGS");
  assert.ok(
    enKeys.includes("categoriesSubtitle"),
    "Expected categoriesSubtitle in UI_STRINGS"
  );

  for (const locale of locales) {
    const entry = UI_STRINGS[locale];
    assert.ok(entry, `Expected UI_STRINGS.${locale}`);
    assert.deepEqual(
      Object.keys(entry).sort(),
      enKeys,
      `UI_STRINGS.${locale} key mismatch`
    );
    for (const key of enKeys) {
      const val = entry[key];
      if (Array.isArray(val)) {
        assert.ok(val.length > 0, `Expected non-empty array UI_STRINGS.${locale}.${key}`);
        for (const item of val) {
          assert.equal(typeof item, "string");
          assert.ok(item.trim().length > 0, `Expected non-empty item in ${locale}.${key}`);
        }
      } else {
        assert.equal(typeof val, "string");
        assert.ok(val.trim().length > 0, `Expected non-empty string UI_STRINGS.${locale}.${key}`);
      }
    }
  }

  const landingSrc = fs.readFileSync(
    path.join(srcRoot, "components/KbLandingClient.tsx"),
    "utf8"
  );
  assert.equal(
    landingSrc.includes("Read Full FAQ"),
    false,
    "KbLandingClient.tsx must not contain hardcoded 'Read Full FAQ'"
  );
});

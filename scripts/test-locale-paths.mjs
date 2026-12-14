import test from "node:test";
import assert from "node:assert/strict";
import { buildLocalizedPath, stripLocalePrefix } from "../src/lib/locale.ts";
import {
  extractAuditShotId,
  resolveDocScreenshotUrl,
  toEnglishDocScreenshotFallback,
} from "../src/lib/screenshotCdn.ts";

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
    buildLocalizedPath("en", "/es/docs/Accept_Payments/Stripe_QR_Codes"),
    "/docs/Accept_Payments/Stripe_QR_Codes"
  );
});

test("resolveDocScreenshotUrl routes FR audit shots to /audit/fr/ without doubling and preserves EN & static assets", () => {
  const enUrl =
    "https://gktdqqfghkmdsgtyzfmt.supabase.co/storage/v1/object/public/events/screenshots/audit/standings_home.png";
  const frUrl =
    "https://gktdqqfghkmdsgtyzfmt.supabase.co/storage/v1/object/public/events/screenshots/audit/fr/standings_home.png";

  assert.equal(resolveDocScreenshotUrl(enUrl, "en"), enUrl);
  assert.equal(resolveDocScreenshotUrl(enUrl, "fr"), frUrl);
  assert.equal(resolveDocScreenshotUrl(frUrl, "fr"), frUrl);
  assert.equal(
    resolveDocScreenshotUrl("/doc-assets/shared/Billing_and_Account/pricing-tiers-upgrade.png", "fr"),
    "/doc-assets/shared/Billing_and_Account/pricing-tiers-upgrade.png"
  );
});

test("extractAuditShotId matches both EN and localized /audit/<lang>/ paths and toEnglishDocScreenshotFallback strips locale", () => {
  const enUrl =
    "https://gktdqqfghkmdsgtyzfmt.supabase.co/storage/v1/object/public/events/screenshots/audit/band_standings.png";
  const frUrl =
    "https://gktdqqfghkmdsgtyzfmt.supabase.co/storage/v1/object/public/events/screenshots/audit/fr/band_standings.png";

  assert.equal(extractAuditShotId(enUrl), "band_standings");
  assert.equal(extractAuditShotId(frUrl), "band_standings");
  assert.equal(toEnglishDocScreenshotFallback(frUrl), enUrl);
  assert.equal(toEnglishDocScreenshotFallback(enUrl), enUrl);
});

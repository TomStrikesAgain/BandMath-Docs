import test from "node:test";
import assert from "node:assert/strict";
import { buildLocalizedPath, stripLocalePrefix } from "../src/lib/locale.ts";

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

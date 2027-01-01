import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { registerHooks } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";

const srcRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../src");

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === "./locale" && context.parentURL?.endsWith("/src/lib/seo.ts")) {
      return nextResolve("./locale.ts", context);
    }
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

const {
  buildDocArticleJsonLd,
  buildDocArticleMetadata,
  buildHomeMetadata,
} = await import("../src/lib/seo.ts");
const { default: sitemap } = await import("../src/app/sitemap.ts");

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
    "it",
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
    "it",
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

test("Home metadata emits 6-locale hreflang + x-default", () => {
  const meta = buildHomeMetadata("fr", "Centre d'aide BandMath", "Guides et support.");
  assert.equal(meta.alternates?.canonical, "https://learn.itsbandmath.com/fr");
  assert.equal(meta.alternates?.languages?.["x-default"], "https://learn.itsbandmath.com/");
  assert.equal(meta.alternates?.languages?.pl, "https://learn.itsbandmath.com/pl");
  assert.equal(meta.alternates?.languages?.it, "https://learn.itsbandmath.com/it");
});

test("B2-837 / B2-928 Touring Playbooks wire Sticky Phone Viewer audit screenshots and 301 redirects from retired Advanced_Workflows", () => {
  const expectedEn = [
    {
      slug: "1am-show-settlement-sheet-guide",
      shotIds: [
        "sheet_flat_deal_term",
        "sheet_merch_cut_term",
        "sheet_event_merch_breakdown",
        "promoter_event_details_deal",
        "promoter_ledger_hub",
        "band_event_details_deal",
      ],
    },
    {
      slug: "sell-concert-tickets-zero-platform-commission",
      shotIds: [
        "band_event_details_tickets",
        "sheet_event_ticket_breakdown",
        "sheet_share_link",
        "terminal_event_tickets",
        "terminal_bouncer_scanner",
        "terminal_shows_pos",
      ],
    },
  ];

  for (const { slug, shotIds } of expectedEn) {
    const article = kbIndex.locales.en.articles.find((a) => a.slug === slug);
    assert.ok(article, `Expected en article ${slug}`);
    assert.deepEqual(
      article.screenshots.map((s) => s.src),
      shotIds.map(
        (id) =>
          `https://gktdqqfghkmdsgtyzfmt.supabase.co/storage/v1/object/public/events/screenshots/audit/${id}.png`
      )
    );
  }

  const frTicketing = kbIndex.locales.fr.articles.find(
    (a) => a.slug === "billetterie-concert-sans-commission-guide"
  );
  assert.ok(frTicketing, "Expected FR billetterie-concert-sans-commission-guide");
  assert.deepEqual(
    frTicketing.screenshots.map((s) => s.src),
    [
      "band_event_details_tickets",
      "sheet_share_link",
      "terminal_bouncer_scanner",
      "promoter_event_details_deal",
    ].map(
      (id) =>
        `https://gktdqqfghkmdsgtyzfmt.supabase.co/storage/v1/object/public/events/screenshots/audit/fr/${id}.png`
    )
  );

  const nextConfigSrc = fs.readFileSync(
    new URL("../next.config.ts", import.meta.url),
    "utf8"
  );
  assert.match(nextConfigSrc, /source:\s*"\/docs\/Advanced_Workflows\/Multi_Currency_Touring"/);
  assert.match(nextConfigSrc, /source:\s*"\/docs\/Advanced_Workflows\/At_Cost_Member_Purchase"/);
  assert.match(nextConfigSrc, /source:\s*"\/fr\/docs\/Advanced_Workflows\/Zero_Commission_Concert_Ticketing"/);
});

test("B2-859 FR Band Charter parity and B2-445/B2-818 Show Call Sheet docs are indexed in EN and FR", () => {
  const enCharter = kbIndex.locales.en.articles.find(
    (a) => a.slug === "The_Band_Charter"
  );
  const frCharter = kbIndex.locales.fr.articles.find(
    (a) => a.slug === "The_Band_Charter"
  );
  assert.ok(enCharter, "Expected EN The_Band_Charter");
  assert.ok(frCharter, "Expected FR The_Band_Charter");
  assert.equal(frCharter.url, "/fr/docs/Getting_Started/The_Band_Charter");
  assert.ok(
    enCharter.screenshots.some((s) => s.src.endsWith("/sheet_band_charter.png")),
    "Expected EN The_Band_Charter to wire sheet_band_charter.png"
  );
  assert.ok(
    frCharter.screenshots.some((s) => s.src.endsWith("/sheet_band_charter.png")),
    "Expected FR The_Band_Charter to wire sheet_band_charter.png"
  );

  for (const locale of ["en", "fr"]) {
    const showsGuide = kbIndex.locales[locale].articles.find(
      (a) => a.slug === "Creating_and_Joining_Shows"
    );
    assert.ok(showsGuide, `Expected ${locale} Creating_and_Joining_Shows`);
    assert.match(showsGuide.plainText, /SHOW SCHEDULE/);
    assert.match(showsGuide.plainText, /House Tech Specs/);
  }

  for (const locale of ["en", "fr", "es", "de", "pl", "it"]) {
    const closingRoom = kbIndex.locales[locale].articles.find(
      (a) => a.slug === "Multi_Band_Closing_Room"
    );
    assert.ok(closingRoom, `Expected ${locale} Multi_Band_Closing_Room`);
    assert.match(closingRoom.plainText, /Sound \/ Crew/);
    assert.match(closingRoom.plainText, /FLAT PAY/);
    assert.match(closingRoom.plainText, /Shared Across Bands/);
    assert.match(closingRoom.plainText, /TICKET SPLIT/);
    assert.match(closingRoom.plainText, /100% Own Links/);
    assert.match(closingRoom.plainText, /Pro-Rata by Sales/);
    assert.match(closingRoom.plainText, /Deduct Stripe/);
    assert.match(closingRoom.plainText, /APPLY DEALS/);
    assert.ok(
      closingRoom.screenshots.some((s) => s.src.endsWith("/sheet_ticket_split.png")),
      `Expected ${locale} Multi_Band_Closing_Room to wire sheet_ticket_split.png`
    );
  }
});

test("All 6 locales reach 40/40 core parity and EN/FR document B2-861 claim gate + checkout organizer logo", () => {
  const paritySlugs = [
    "The_Band_Charter",
    "At_Cost_Member_Purchase",
    "Online_Ticketing_and_Promoter_Links",
  ];
  for (const locale of ["en", "fr", "es", "de", "pl", "it"]) {
    for (const slug of paritySlugs) {
      const article = kbIndex.locales[locale].articles.find((a) => a.slug === slug);
      assert.ok(article, `Expected ${locale} article ${slug}`);
    }
  }

  for (const locale of ["en", "fr"]) {
    const onlineTicketing = kbIndex.locales[locale].articles.find(
      (a) => a.slug === "Online_Ticketing_and_Promoter_Links"
    );
    assert.ok(onlineTicketing, `Expected ${locale} Online_Ticketing_and_Promoter_Links`);
    assert.match(onlineTicketing.plainText, /Share Ticket Link/);
    assert.match(onlineTicketing.plainText, /tix\.itsbandmath\.com/);
    assert.match(onlineTicketing.plainText, /BandMath Ticketing/);
  }
});

test("Unified Merch_and_POS wires 6 sequential screenshots across all 6 locales and removes Inventory_Analyzer with 301 redirects", () => {
  const expectedShots = [
    "band_merch_warehouse_catalog",
    "band_merch_warehouse_add_stock",
    "band_merch_dashboard",
    "sheet_cart_review_merch",
    "band_merch_warehouse_stock",
    "sheet_update_qty",
  ];

  for (const locale of ["en", "fr", "de", "es", "pl", "it"]) {
    const legacy = kbIndex.locales[locale].articles.find(
      (a) => a.slug === "Inventory_Analyzer"
    );
    assert.equal(legacy, undefined, `Expected ${locale} Inventory_Analyzer to be removed`);

    const unified = kbIndex.locales[locale].articles.find(
      (a) => a.slug === "Merch_and_POS"
    );
    assert.ok(unified, `Expected ${locale} Merch_and_POS`);

    const auditPrefix = locale === "fr" ? "/audit/fr/" : "/audit/";
    assert.deepEqual(
      unified.screenshots.map((s) => s.src),
      expectedShots.map(
        (id) =>
          `https://gktdqqfghkmdsgtyzfmt.supabase.co/storage/v1/object/public/events/screenshots${auditPrefix}${id}.png`
      )
    );
  }

  const nextConfigPath = new URL("../next.config.ts", import.meta.url);
  const nextConfigSrc = fs.readFileSync(nextConfigPath, "utf8");
  assert.match(nextConfigSrc, /source:\s*"\/docs\/Features\/Inventory_Analyzer"/);
  assert.match(
    nextConfigSrc,
    /source:\s*"\/:locale\(fr\|de\|es\|pl\|it\)\/docs\/Features\/Inventory_Analyzer"/
  );
  assert.match(nextConfigSrc, /destination:\s*"\/docs\/Merch_and_Payments\/Merch_and_POS"/);
  assert.match(nextConfigSrc, /destination:\s*"\/:locale\/docs\/Merch_and_Payments\/Merch_and_POS"/);
});

test("sitemap omits redirecting /docs index and emits root, locale roots, and all 6-locale articles", () => {
  const entries = sitemap();
  const urls = entries.map((entry) => entry.url);

  assert.equal(new Set(urls).size, urls.length, "Expected zero duplicate sitemap URLs");
  assert.equal(
    urls.length,
    6 + 6 * 40 + 13,
    "Expected 6 locale roots + 6 * 40 core articles + 13 Touring Playbooks (11 EN + 2 FR)"
  );

  assert.ok(urls.includes("https://learn.itsbandmath.com/"));
  for (const locale of ["fr", "de", "es", "pl", "it"]) {
    assert.ok(urls.includes(`https://learn.itsbandmath.com/${locale}`));
    assert.ok(!urls.includes(`https://learn.itsbandmath.com/${locale}/docs`));
  }
  assert.ok(!urls.includes("https://learn.itsbandmath.com/docs"));
  assert.ok(
    urls.includes("https://learn.itsbandmath.com/docs/Getting_Started/The_First_Tour")
  );
  assert.ok(
    urls.includes("https://learn.itsbandmath.com/fr/docs/Getting_Started/The_First_Tour")
  );
  assert.ok(
    urls.includes("https://learn.itsbandmath.com/it/docs/Getting_Started/The_First_Tour")
  );
  assert.ok(
    urls.includes(
      "https://learn.itsbandmath.com/docs/Touring_Playbooks/vat-on-concert-tickets-and-merch-europe"
    )
  );
  assert.ok(
    urls.includes(
      "https://learn.itsbandmath.com/fr/docs/Touring_Playbooks/gerer-caisse-merch-et-frais-de-tournee"
    )
  );
});

test("Touring Playbooks (11 EN + 2 FR) are indexed with >=3 screenshots each and FR-only playbooks set x-default to canonical FR URL", () => {
  const enPlaybooks = kbIndex.locales.en.articles.filter(
    (a) => a.categoryId === "Touring_Playbooks"
  );
  const frPlaybooks = kbIndex.locales.fr.articles.filter(
    (a) => a.categoryId === "Touring_Playbooks"
  );
  assert.equal(enPlaybooks.length, 11, "Expected 11 EN Touring Playbooks");
  assert.equal(frPlaybooks.length, 2, "Expected 2 FR Touring Playbooks");

  for (const pb of [...enPlaybooks, ...frPlaybooks]) {
    assert.ok(
      pb.screenshots.length >= 3,
      `Expected >=3 screenshots on ${pb.id}, got ${pb.screenshots.length}`
    );
  }

  const frOnlyMeta = buildDocArticleMetadata("fr", frPlaybooks[0], ["fr"]);
  assert.equal(
    frOnlyMeta.alternates?.languages?.["x-default"],
    frOnlyMeta.alternates?.canonical
  );
});

test("Band-first 8-category IA ordering, concise Touring Playbook sidebar labels, and 301 redirects are enforced", () => {
  const enCategories = kbIndex.locales.en.categories.map((c) => c.id);
  assert.deepEqual(enCategories, [
    "Getting_Started",
    "Ledger_and_Treasury",
    "Merch_and_Payments",
    "Events_and_Closing_Room",
    "Troubleshooting",
    "Touring_Playbooks",
    "Team_Management",
    "Account_and_Settings",
  ]);

  const enPlaybooksCategory = kbIndex.locales.en.categories.find(
    (c) => c.id === "Touring_Playbooks"
  );
  assert.ok(enPlaybooksCategory, "Expected Touring_Playbooks category");
  for (const art of enPlaybooksCategory.articles) {
    assert.ok(
      art.sidebarLabel.length <= 40,
      `Expected concise sidebarLabel <= 40 chars on ${art.id}, got "${art.sidebarLabel}"`
    );
  }
  assert.equal(
    enPlaybooksCategory.articles[enPlaybooksCategory.articles.length - 1].slug,
    "cross-border-touring-one-home-currency"
  );

  const nextConfigSrc = fs.readFileSync(
    new URL("../next.config.ts", import.meta.url),
    "utf8"
  );
  for (const moved of [
    "Features/The_Ledger",
    "Team_Management/The_Band_Bank",
    "Accept_Payments/Tap_to_Pay",
    "Billing_and_Account/Upgrading_and_Downgrading",
    "Settings_and_Preferences/Localization",
  ]) {
    assert.ok(
      nextConfigSrc.includes(moved),
      `Expected 301 redirect entry in next.config.ts for ${moved}`
    );
  }
});

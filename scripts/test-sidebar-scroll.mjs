import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  clearSidebarScrollCacheForTests,
  computeNextSidebarScrollTop,
  getSidebarScrollStorageKey,
  readSavedSidebarScrollTop,
  writeSavedSidebarScrollTop,
} from "../src/lib/sidebarScroll.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DOC_ARTICLE_CLIENT_PATH = path.resolve(
  __dirname,
  "../src/components/DocArticleClient.tsx"
);

test("sidebar scroll persistence stores per-locale non-negative values and survives storage errors", () => {
  clearSidebarScrollCacheForTests();

  const store = new Map();
  const mockStorage = {
    getItem(key) {
      return store.has(key) ? store.get(key) : null;
    },
    setItem(key, value) {
      store.set(key, value);
    },
  };

  assert.equal(getSidebarScrollStorageKey("en"), "bandmath_kb_sidebar_scroll_en");
  assert.equal(getSidebarScrollStorageKey("fr"), "bandmath_kb_sidebar_scroll_fr");

  assert.equal(writeSavedSidebarScrollTop("en", 482.6, mockStorage), 483);
  assert.equal(writeSavedSidebarScrollTop("fr", -25, mockStorage), 0);
  assert.equal(writeSavedSidebarScrollTop("en", Number.NaN, mockStorage), null);

  assert.equal(readSavedSidebarScrollTop("en", mockStorage), 483);
  assert.equal(readSavedSidebarScrollTop("fr", mockStorage), 0);

  const throwingStorage = {
    getItem() {
      throw new Error("SecurityError");
    },
    setItem() {
      throw new Error("QuotaExceededError");
    },
  };

  assert.equal(writeSavedSidebarScrollTop("de", 310, throwingStorage), 310);
  assert.equal(readSavedSidebarScrollTop("de", throwingStorage), 310);
});

test("computeNextSidebarScrollTop preserves scroll when active item is visible and centers when off-screen", () => {
  // Active item is already inside the visible sidebar viewport -> preserve user scroll (null)
  assert.equal(
    computeNextSidebarScrollTop({
      currentScrollTop: 520,
      containerTop: 100,
      containerBottom: 700,
      containerHeight: 600,
      activeTop: 360,
      activeBottom: 392,
      activeHeight: 32,
    }),
    null
  );

  // Active item is below the viewport (e.g. Touring Playbook when sidebar is at top) -> center it
  assert.equal(
    computeNextSidebarScrollTop({
      currentScrollTop: 0,
      containerTop: 100,
      containerBottom: 700,
      containerHeight: 600,
      activeTop: 950,
      activeBottom: 982,
      activeHeight: 32,
    }),
    566
  );

  // Active item is above the viewport near the top -> clamp cleanly to >= 0
  assert.equal(
    computeNextSidebarScrollTop({
      currentScrollTop: 150,
      containerTop: 100,
      containerBottom: 700,
      containerHeight: 600,
      activeTop: 40,
      activeBottom: 72,
      activeHeight: 32,
    }),
    0
  );
});

test("DocArticleClient wires desktopSidebarScrollRef, data-sidebar-active, useIsomorphicLayoutEffect, and writeSavedSidebarScrollTop", () => {
  const source = fs.readFileSync(DOC_ARTICLE_CLIENT_PATH, "utf8");
  assert.ok(source.includes("desktopSidebarScrollRef"));
  assert.ok(source.includes("data-sidebar-active"));
  assert.ok(source.includes("useIsomorphicLayoutEffect"));
  assert.ok(source.includes("writeSavedSidebarScrollTop"));
});

test("DocArticleClient renders left-rail full-height zoom lightbox controls without Design Audit Quick Tag/Compare", () => {
  const source = fs.readFileSync(DOC_ARTICLE_CLIENT_PATH, "utf8");
  for (const token of [
    "lightboxZoom",
    "lightboxFullscreen",
    "lightboxNaturalWidth",
    "FULLSCREEN",
    "150%",
    "ArrowLeft",
  ]) {
    assert.ok(source.includes(token), `Expected ${token} in DocArticleClient.tsx`);
  }
  assert.ok(!source.includes("Quick Tag"));
});

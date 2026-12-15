import test from "node:test";
import assert from "node:assert/strict";
import {
  detectAutoFlag,
  isFounderBioQuery,
  KB_CHAT_GENERATION_CONFIG,
  KB_CHAT_MAX_OUTPUT_TOKENS,
} from "../src/lib/kbChatGuards.ts";

test("detectAutoFlag flags bm25-offline-synth as fallback even with citations", () => {
  assert.equal(
    detectAutoFlag("Here is what our guide says about recurring expenses.", 3, "bm25-offline-synth"),
    "fallback"
  );
});

test("detectAutoFlag returns none for live Gemini replies with citations", () => {
  assert.equal(
    detectAutoFlag("Tap Repeat Transaction to schedule a recurring expense.", 2, "gemini-3.5-flash-lite"),
    "none"
  );
});

test("detectAutoFlag flags 0 citations or undocumented phrasing as knowledge_gap", () => {
  assert.equal(
    detectAutoFlag("Here is a general answer.", 0, "gemini-3.5-flash-lite"),
    "knowledge_gap"
  );
  assert.equal(
    detectAutoFlag("This feature is not documented in our guides yet.", 2, "gemini-3.5-flash-lite"),
    "knowledge_gap"
  );
});

test("isFounderBioQuery rejects e37079cc recurring rent pause/resume and product actor queries", () => {
  assert.equal(
    isFounderBioQuery(
      "Can I set up a recurring monthly rehearsal room rent expense and pause or resume it later?"
    ),
    false
  );
  assert.equal(isFounderBioQuery("How do I see who created a transaction?"), false);
  assert.equal(isFounderBioQuery("Can I see who made a merch sale?"), false);
});

test("isFounderBioQuery matches genuine founder and CV queries", () => {
  assert.equal(isFounderBioQuery("Who built BandMath?"), true);
  assert.equal(isFounderBioQuery("Where can I see Tom Mares's CV?"), true);
});

test("KB_CHAT_GENERATION_CONFIG provides >= 1024 output tokens to prevent mid-sentence truncation", () => {
  assert.equal(KB_CHAT_MAX_OUTPUT_TOKENS, 1200);
  assert.ok(KB_CHAT_GENERATION_CONFIG.maxOutputTokens >= 1024);
  assert.equal(KB_CHAT_GENERATION_CONFIG.temperature, 0.25);
});

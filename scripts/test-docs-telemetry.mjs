import test from "node:test";
import assert from "node:assert/strict";
import {
  getDocsTrackEndpoint,
  installDocsErrorListeners,
  isPrivacyOptedOut,
  MAX_CLIENT_ERRORS_PER_SESSION,
  sendDocsTelemetryEvent,
} from "../src/lib/docsTelemetry.ts";

test("getDocsTrackEndpoint routes localhost to sandbox 54321 and prod to supabase", () => {
  assert.equal(
    getDocsTrackEndpoint("localhost", undefined),
    "http://127.0.0.1:54321/functions/v1/track-marketing-event"
  );
  assert.equal(
    getDocsTrackEndpoint("127.0.0.1", undefined),
    "http://127.0.0.1:54321/functions/v1/track-marketing-event"
  );
  assert.equal(
    getDocsTrackEndpoint("learn.itsbandmath.com", undefined),
    "https://gktdqqfghkmdsgtyzfmt.supabase.co/functions/v1/track-marketing-event"
  );
});

test("isPrivacyOptedOut and sendDocsTelemetryEvent honor DNT and GPC with cookieless fetch", () => {
  assert.equal(isPrivacyOptedOut({ doNotTrack: "1" }), true);
  assert.equal(isPrivacyOptedOut({ globalPrivacyControl: true }), true);
  assert.equal(isPrivacyOptedOut({ doNotTrack: "0", globalPrivacyControl: false }), false);

  const calls = [];
  const mockFetch = async (url, init) => {
    calls.push({ url, init });
    return { ok: true };
  };

  assert.equal(
    sendDocsTelemetryEvent(
      { event_type: "pageview" },
      { fetchImpl: mockFetch, navigatorLike: { doNotTrack: "1" } }
    ),
    false
  );
  assert.equal(calls.length, 0);

  const sent = sendDocsTelemetryEvent(
    { event_type: "pageview" },
    {
      fetchImpl: mockFetch,
      navigatorLike: { doNotTrack: "0", userAgent: "Mozilla/5.0" },
      hostname: "learn.itsbandmath.com",
      pathname: "/fr/docs/Features/The_Ledger",
      locale: "fr",
    }
  );
  assert.equal(sent, true);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].init.credentials, "omit");
  assert.equal(calls[0].init.keepalive, true);
  assert.equal(calls[0].init.headers["Content-Type"], "text/plain");
  const body = JSON.parse(calls[0].init.body);
  assert.equal(body.event_type, "pageview");
  assert.equal(body.environment, "production");
  assert.equal(body.path, "/fr/docs/Features/The_Ledger");
});

test("installDocsErrorListeners rate-limits client_error events to 5 per session", () => {
  const listeners = new Map();
  const target = {
    addEventListener(type, fn) {
      listeners.set(type, fn);
    },
    removeEventListener(type, fn) {
      if (listeners.get(type) === fn) listeners.delete(type);
    },
  };

  const emitted = [];
  const cleanup = installDocsErrorListeners((payload) => {
    emitted.push(payload);
    return true;
  }, target);

  const onError = listeners.get("error");
  const onRej = listeners.get("unhandledrejection");
  assert.ok(onError);
  assert.ok(onRej);

  onRej({ reason: new Error("Rejected first") });
  for (let i = 0; i < MAX_CLIENT_ERRORS_PER_SESSION + 3; i += 1) {
    onError({
      message: `Boom ${i}`,
      filename: "app.js",
      lineno: 10 + i,
      colno: 2,
      error: new TypeError(`Type boom ${i}`),
    });
  }

  assert.equal(emitted.length, MAX_CLIENT_ERRORS_PER_SESSION);
  assert.equal(emitted[0].event_type, "client_error");
  assert.equal(emitted[0].error_type, "unhandled_rejection");
  assert.equal(emitted[1].event_type, "client_error");
  assert.equal(emitted[1].error_type, "js_error");
  assert.equal(emitted[1].source_file, "app.js");
  assert.equal(emitted[1].line_no, 10);
  assert.equal(emitted[1].col_no, 2);
  assert.ok(typeof emitted[1].stack_preview === "string");

  cleanup();
  assert.equal(listeners.size, 0);
});

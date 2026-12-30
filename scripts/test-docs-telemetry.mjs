import test from "node:test";
import assert from "node:assert/strict";
import {
  getDocsTrackEndpoint,
  installDocsErrorListeners,
  isAutomatedBrowser,
  isPrivacyOptedOut,
  MAX_CLIENT_ERRORS_PER_SESSION,
  sendDocsTelemetryEvent,
} from "../src/lib/docsTelemetry.ts";
import { OPTIONS, POST } from "../src/app/api/t/route.ts";

test("getDocsTrackEndpoint routes both localhost and prod through same-origin /api/t", () => {
  assert.equal(getDocsTrackEndpoint("localhost"), "/api/t");
  assert.equal(getDocsTrackEndpoint("127.0.0.1"), "/api/t");
  assert.equal(getDocsTrackEndpoint("learn.itsbandmath.com"), "/api/t");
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
  assert.equal(calls[0].url, "/api/t");
  assert.equal(body.event_type, "pageview");
  assert.equal(body.environment, "production");
  assert.equal(body.path, "/fr/docs/Features/The_Ledger");

  const localSent = sendDocsTelemetryEvent(
    { event_type: "pageview" },
    {
      fetchImpl: mockFetch,
      navigatorLike: { doNotTrack: "0", userAgent: "Mozilla/5.0" },
      hostname: "localhost",
      pathname: "/docs",
      locale: "en",
    }
  );
  assert.equal(localSent, true);
  assert.equal(calls.length, 2);
  assert.equal(calls[1].url, "/api/t");
  assert.equal(calls[1].init.keepalive, true);
  assert.equal(calls[1].init.credentials, "omit");
  assert.equal(calls[1].init.headers["Content-Type"], "text/plain");
  assert.equal(JSON.parse(calls[1].init.body).environment, "sandbox");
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

test("/api/t OPTIONS returns 204 with zero Set-Cookie headers", () => {
  const res = OPTIONS();
  assert.equal(res.status, 204);
  assert.equal(res.headers.get("set-cookie"), null);
});

test("/api/t POST relays raw body and country/client headers cookielessly", async () => {
  const originalFetch = globalThis.fetch;
  const originalUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const forwarded = [];

  globalThis.fetch = async (url, init) => {
    forwarded.push({ url, init });
    return new Response(null, { status: 204 });
  };

  try {
    delete process.env.NEXT_PUBLIC_SUPABASE_URL;
    const req = new Request("https://learn.itsbandmath.com/api/t", {
      method: "POST",
      headers: {
        "content-type": "text/plain",
        "x-vercel-ip-country": "FR",
        origin: "https://learn.itsbandmath.com",
        "user-agent": "Mozilla/5.0 Test",
        "x-forwarded-for": "203.0.113.42",
        cookie: "ignored=1",
      },
      body: JSON.stringify({ event_type: "pageview", path: "/fr/docs" }),
    });

    const res = await POST(req);
    assert.equal(res.status, 204);
    assert.equal(res.headers.get("set-cookie"), null);
    assert.equal(forwarded.length, 1);
    assert.equal(
      forwarded[0].url,
      "https://gktdqqfghkmdsgtyzfmt.supabase.co/functions/v1/track-marketing-event"
    );
    assert.equal(forwarded[0].init.method, "POST");
    assert.equal(forwarded[0].init.body, JSON.stringify({ event_type: "pageview", path: "/fr/docs" }));

    const outHeaders = new Headers(forwarded[0].init.headers);
    assert.equal(outHeaders.get("content-type"), "text/plain");
    assert.equal(outHeaders.get("x-vercel-ip-country"), "FR");
    assert.equal(outHeaders.get("origin"), "https://learn.itsbandmath.com");
    assert.equal(outHeaders.get("user-agent"), "Mozilla/5.0 Test");
    assert.equal(outHeaders.get("x-forwarded-for"), "203.0.113.42");
    assert.equal(outHeaders.get("cookie"), null);
  } finally {
    globalThis.fetch = originalFetch;
    if (originalUrl !== undefined) {
      process.env.NEXT_PUBLIC_SUPABASE_URL = originalUrl;
    }
  }
});

test("/api/t POST from localhost relays to local Supabase :54321 without requiring .env", async () => {
  const originalFetch = globalThis.fetch;
  const originalUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const forwarded = [];

  globalThis.fetch = async (url, init) => {
    forwarded.push({ url, init });
    return new Response(null, { status: 204 });
  };

  try {
    process.env.NEXT_PUBLIC_SUPABASE_URL = "https://gktdqqfghkmdsgtyzfmt.supabase.co";
    const req = new Request("http://localhost:3002/api/t", {
      method: "POST",
      headers: {
        "content-type": "text/plain",
        origin: "http://localhost:3002",
      },
      body: JSON.stringify({ event_type: "pageview", environment: "sandbox", path: "/docs" }),
    });

    const res = await POST(req);
    assert.equal(res.status, 204);
    assert.equal(res.headers.get("set-cookie"), null);
    assert.equal(forwarded.length, 1);
    assert.equal(
      forwarded[0].url,
      "http://127.0.0.1:54321/functions/v1/track-marketing-event"
    );
  } finally {
    globalThis.fetch = originalFetch;
    if (originalUrl !== undefined) {
      process.env.NEXT_PUBLIC_SUPABASE_URL = originalUrl;
    } else {
      delete process.env.NEXT_PUBLIC_SUPABASE_URL;
    }
  }
});

test("isAutomatedBrowser detects headless scrapers and short-circuits sendDocsTelemetryEvent", () => {
  assert.equal(isAutomatedBrowser({ webdriver: true, languages: ["en-US"] }), true);
  assert.equal(isAutomatedBrowser({ webdriver: false, languages: [] }), true);
  assert.equal(
    isAutomatedBrowser({ webdriver: false, languages: ["en-US", "fr"] }),
    false
  );
  assert.equal(isAutomatedBrowser(undefined), false);

  const calls = [];
  const mockFetch = async (url, init) => {
    calls.push({ url, init });
    return { ok: true };
  };

  assert.equal(
    sendDocsTelemetryEvent(
      { event_type: "pageview" },
      { fetchImpl: mockFetch, navigatorLike: { webdriver: true } }
    ),
    false
  );
  assert.equal(
    sendDocsTelemetryEvent(
      { event_type: "pageview" },
      { fetchImpl: mockFetch, navigatorLike: { webdriver: false, languages: [] } }
    ),
    false
  );
  assert.equal(calls.length, 0);
});

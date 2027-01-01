export const MAX_CLIENT_ERRORS_PER_SESSION = 5;

export type DocsTelemetryPayload = Record<string, unknown> & {
  event_type: "pageview" | "cta_click" | "client_error" | string;
};

export interface PrivacyNavigatorLike {
  doNotTrack?: string | null;
  globalPrivacyControl?: boolean;
  userAgent?: string;
  webdriver?: boolean;
  languages?: readonly string[];
}

export function isPrivacyOptedOut(
  nav: PrivacyNavigatorLike | undefined = typeof navigator !== "undefined"
    ? (navigator as PrivacyNavigatorLike)
    : undefined
): boolean {
  if (!nav) return false;
  return nav.doNotTrack === "1" || nav.globalPrivacyControl === true;
}

export function isAutomatedBrowser(
  nav: PrivacyNavigatorLike | undefined = typeof navigator !== "undefined"
    ? (navigator as PrivacyNavigatorLike)
    : undefined
): boolean {
  if (!nav) return false;
  return (
    Boolean(nav.webdriver) ||
    (Array.isArray(nav.languages) && nav.languages.length === 0)
  );
}

export function getDocsTrackEndpoint(
  _hostname: string | undefined = typeof window !== "undefined"
    ? window.location.hostname
    : undefined
): string {
  return "/api/t";
}

export function getDocsEnvironment(
  hostname: string | undefined = typeof window !== "undefined"
    ? window.location.hostname
    : undefined
): "sandbox" | "production" {
  if (hostname === "localhost" || hostname === "127.0.0.1") {
    return "sandbox";
  }
  return "production";
}

export function detectDocsDeviceClass(
  userAgent: string | undefined = typeof navigator !== "undefined"
    ? navigator.userAgent
    : undefined
): "tablet" | "mobile" | "desktop" | "unknown" {
  if (!userAgent) return "unknown";
  if (/ipad|tablet/i.test(userAgent)) return "tablet";
  if (/mobi|android|iphone/i.test(userAgent)) return "mobile";
  return "desktop";
}

export interface SendTelemetryOptions {
  fetchImpl?: typeof fetch;
  navigatorLike?: PrivacyNavigatorLike;
  hostname?: string;
  pathname?: string;
  referrer?: string;
  locale?: string;
  envUrl?: string;
}

export function sendDocsTelemetryEvent(
  payload: DocsTelemetryPayload,
  opts: SendTelemetryOptions = {}
): boolean {
  const nav =
    opts.navigatorLike ??
    (typeof navigator !== "undefined"
      ? (navigator as PrivacyNavigatorLike)
      : undefined);

  if (isPrivacyOptedOut(nav) || isAutomatedBrowser(nav)) {
    return false;
  }

  const fetchFn =
    opts.fetchImpl ?? (typeof fetch === "function" ? fetch : undefined);
  if (!fetchFn) {
    return false;
  }

  const hostname =
    opts.hostname ??
    (typeof window !== "undefined" ? window.location.hostname : "learn.itsbandmath.com");
  const pathname =
    opts.pathname ??
    (typeof window !== "undefined" ? window.location.pathname : "/");
  const rawReferrer =
    opts.referrer ?? (typeof document !== "undefined" ? document.referrer : "");

  let referrerHost: string | null = null;
  if (rawReferrer) {
    try {
      referrerHost = new URL(rawReferrer).hostname;
    } catch {
      referrerHost = null;
    }
  }

  const locale =
    opts.locale ??
    (typeof document !== "undefined" ? document.documentElement?.lang || "en" : "en");

  const body = {
    environment: getDocsEnvironment(hostname),
    domain: hostname,
    path: pathname,
    referrer_host: referrerHost,
    device_class: detectDocsDeviceClass(nav?.userAgent),
    locale,
    ...payload,
  };

  const endpoint = getDocsTrackEndpoint(hostname);

  try {
    Promise.resolve(
      fetchFn(endpoint, {
        method: "POST",
        mode: "cors",
        credentials: "omit",
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify(body),
        keepalive: true,
      })
    ).catch(() => {});
    return true;
  } catch {
    return false;
  }
}

export function trackDocsCtaClick(
  params: { ctaTarget: string; ctaId: string; locale?: string },
  opts: SendTelemetryOptions = {}
): boolean {
  return sendDocsTelemetryEvent(
    {
      event_type: "cta_click",
      cta_target: params.ctaTarget,
      slide_id: params.ctaId,
    },
    {
      ...opts,
      locale: params.locale ?? opts.locale,
    }
  );
}

export function installDocsErrorListeners(
  sendFn: (payload: DocsTelemetryPayload) => boolean = (p) =>
    sendDocsTelemetryEvent(p),
  target: Pick<Window, "addEventListener" | "removeEventListener"> | undefined =
    typeof window !== "undefined" ? window : undefined
): () => void {
  if (!target) return () => {};

  let sentCount = 0;

  const emitError = (details: {
    error_type: "js_error" | "unhandled_rejection" | "http_5xx" | "react_error_boundary";
    message: string;
    source_file?: string;
    line_no?: number | null;
    col_no?: number | null;
    stack_preview?: string;
  }) => {
    if (sentCount >= MAX_CLIENT_ERRORS_PER_SESSION) return;
    sentCount += 1;
    sendFn({
      event_type: "client_error",
      error_type: details.error_type,
      message: details.message.slice(0, 300),
      source_file: details.source_file ? details.source_file.slice(0, 240) : null,
      line_no: details.line_no ?? null,
      col_no: details.col_no ?? null,
      stack_preview: details.stack_preview ? details.stack_preview.slice(0, 500) : null,
    });
  };

  const onError = (event: ErrorEvent) => {
    const errObj = event.error as Error | undefined;
    emitError({
      error_type: "js_error",
      message: String(event.message || errObj?.message || "Unknown window error"),
      source_file: event.filename || undefined,
      line_no: typeof event.lineno === "number" ? event.lineno : null,
      col_no: typeof event.colno === "number" ? event.colno : null,
      stack_preview: typeof errObj?.stack === "string" ? errObj.stack : undefined,
    });
  };

  const onUnhandledRejection = (event: PromiseRejectionEvent) => {
    const reason = event.reason;
    const isErr = reason instanceof Error;
    emitError({
      error_type: "unhandled_rejection",
      message: isErr
        ? reason.message || "Unhandled promise rejection"
        : String(reason ?? "Unhandled promise rejection"),
      stack_preview: isErr && typeof reason.stack === "string" ? reason.stack : undefined,
    });
  };

  target.addEventListener("error", onError as EventListener);
  target.addEventListener("unhandledrejection", onUnhandledRejection as EventListener);

  return () => {
    target.removeEventListener("error", onError as EventListener);
    target.removeEventListener(
      "unhandledrejection",
      onUnhandledRejection as EventListener
    );
  };
}

const PROD_AUDIT_PREFIX =
  "https://gktdqqfghkmdsgtyzfmt.supabase.co/storage/v1/object/public/events/screenshots/audit/";
const LOCAL_AUDIT_PREFIX =
  "http://127.0.0.1:54321/storage/v1/object/public/events/screenshots/audit/";

// Only locales with uploaded `/audit/<locale>/*.png` assets in Supabase Storage.
// Add "es", "de", "pl" here once their localized audit screenshots are uploaded.
const LOCALIZED_AUDIT_LOCALES = new Set(["fr"]);

function applyAuditLocale(relativeAuditPath: string, locale?: string): string {
  if (
    locale &&
    LOCALIZED_AUDIT_LOCALES.has(locale) &&
    !relativeAuditPath.startsWith(`${locale}/`)
  ) {
    return `${locale}/${relativeAuditPath}`;
  }
  return relativeAuditPath;
}

export function extractAuditShotId(src: string): string | null {
  const match = src.match(/\/audit\/(?:[a-z]{2}\/)?([a-z0-9_]+)\.png/i);
  return match ? match[1] : null;
}

export function toEnglishDocScreenshotFallback(url: string): string {
  if (!url) return url;
  return url.replace(/\/audit\/[a-z]{2}\//i, "/audit/");
}

export function resolveDocScreenshotUrl(src: string, locale?: string): string {
  if (!src || !src.startsWith(PROD_AUDIT_PREFIX)) {
    return src;
  }

  const relativeAuditPath = applyAuditLocale(
    src.slice(PROD_AUDIT_PREFIX.length),
    locale
  );

  const customBase = process.env.NEXT_PUBLIC_SCREENSHOTS_BASE_URL?.trim();
  if (customBase) {
    return `${customBase.replace(/\/+$/, "")}/audit/${relativeAuditPath}`;
  }

  const isLocalHost =
    typeof window !== "undefined" &&
    (window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1");

  if (isLocalHost || process.env.NODE_ENV === "development") {
    return `${LOCAL_AUDIT_PREFIX}${relativeAuditPath}`;
  }

  return `${PROD_AUDIT_PREFIX}${relativeAuditPath}`;
}

const PROD_AUDIT_PREFIX =
  "https://gktdqqfghkmdsgtyzfmt.supabase.co/storage/v1/object/public/events/screenshots/audit/";
const LOCAL_AUDIT_PREFIX =
  "http://127.0.0.1:54321/storage/v1/object/public/events/screenshots/audit/";

function applyAuditLocale(relativeAuditPath: string, locale?: string): string {
  if (locale === "fr" && !relativeAuditPath.startsWith("fr/")) {
    return `fr/${relativeAuditPath}`;
  }
  return relativeAuditPath;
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

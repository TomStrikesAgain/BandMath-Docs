const PROD_AUDIT_PREFIX =
  "https://gktdqqfghkmdsgtyzfmt.supabase.co/storage/v1/object/public/events/screenshots/audit/";
const LOCAL_AUDIT_PREFIX =
  "http://127.0.0.1:54321/storage/v1/object/public/events/screenshots/audit/";

export function resolveDocScreenshotUrl(src: string): string {
  if (!src || !src.startsWith(PROD_AUDIT_PREFIX)) {
    return src;
  }

  const customBase = process.env.NEXT_PUBLIC_SCREENSHOTS_BASE_URL?.trim();
  if (customBase) {
    return `${customBase.replace(/\/+$/, "")}/audit/${src.slice(PROD_AUDIT_PREFIX.length)}`;
  }

  const isLocalHost =
    typeof window !== "undefined" &&
    (window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1");

  if (isLocalHost || process.env.NODE_ENV === "development") {
    return `${LOCAL_AUDIT_PREFIX}${src.slice(PROD_AUDIT_PREFIX.length)}`;
  }

  return src;
}

export type SupportedLocale = "en" | "fr" | "de" | "es" | "pl" | "it";

export const SUPPORTED_LOCALES: SupportedLocale[] = [
  "en",
  "fr",
  "de",
  "es",
  "pl",
  "it",
];

export const DEFAULT_LOCALE: SupportedLocale = "en";

export const LOCALE_COOKIE_NAME = "bandmath_docs_lang";
export const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

export const LOCALE_LABELS: Record<SupportedLocale, string> = {
  en: "EN",
  fr: "FR",
  de: "DE",
  es: "ES",
  pl: "PL",
  it: "IT",
};

export function isSupportedLocale(
  value: string | null | undefined
): value is SupportedLocale {
  if (!value) return false;
  const normalized = value.trim().toLowerCase();
  return SUPPORTED_LOCALES.includes(normalized as SupportedLocale);
}

export function normalizeLocale(input?: string): SupportedLocale {
  if (!input) return DEFAULT_LOCALE;
  const normalized = input.trim().toLowerCase();
  return SUPPORTED_LOCALES.includes(normalized as SupportedLocale)
    ? (normalized as SupportedLocale)
    : DEFAULT_LOCALE;
}

export function detectLocaleFromAcceptLanguage(
  acceptLanguage: string | null | undefined
): SupportedLocale {
  if (!acceptLanguage) return DEFAULT_LOCALE;

  const parsed = acceptLanguage
    .split(",")
    .map((entry, index) => {
      const segments = entry.split(";");
      const tag = (segments[0] || "").trim().toLowerCase();
      if (!tag || tag === "*") return null;

      let q = 1;
      for (const param of segments.slice(1)) {
        const match = /^q=([0-9.]+)$/i.exec(param.trim());
        if (match) {
          q = Number(match[1]);
          break;
        }
      }

      if (!Number.isFinite(q) || q <= 0) return null;
      return { tag, q, index };
    })
    .filter(
      (item): item is { tag: string; q: number; index: number } => item !== null
    );

  parsed.sort((a, b) => {
    if (b.q !== a.q) return b.q - a.q;
    return a.index - b.index;
  });

  for (const { tag } of parsed) {
    const primary = tag.split("-")[0];
    if (isSupportedLocale(primary)) {
      return primary;
    }
  }

  return DEFAULT_LOCALE;
}

export function stripLocalePrefix(pathname: string): {
  locale: SupportedLocale | null;
  rest: string;
} {
  const segments = pathname.split("/").filter(Boolean);
  let detectedLocale: SupportedLocale | null = null;
  while (segments.length > 0 && isSupportedLocale(segments[0])) {
    detectedLocale = segments.shift()!.trim().toLowerCase() as SupportedLocale;
  }
  if (detectedLocale !== null) {
    return {
      locale: detectedLocale,
      rest: segments.length > 0 ? `/${segments.join("/")}` : "/",
    };
  }
  return {
    locale: null,
    rest: pathname || "/",
  };
}

export function buildLocalizedPath(
  targetLocale: SupportedLocale,
  cleanPath: string
): string {
  const { rest } = stripLocalePrefix(cleanPath);
  const normalized = rest.startsWith("/") ? rest : `/${rest}`;
  if (targetLocale === "en") {
    return normalized || "/";
  }
  return normalized === "/" ? `/${targetLocale}` : `/${targetLocale}${normalized}`;
}

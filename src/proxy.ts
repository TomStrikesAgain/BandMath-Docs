import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  LOCALE_COOKIE_MAX_AGE,
  LOCALE_COOKIE_NAME,
  SupportedLocale,
  buildLocalizedPath,
  detectLocaleFromAcceptLanguage,
  isSupportedLocale,
  stripLocalePrefix,
} from "@/lib/locale";

function setPreferenceCookie(
  response: NextResponse,
  locale: SupportedLocale,
  isHttps: boolean
) {
  response.cookies.set(LOCALE_COOKIE_NAME, locale, {
    path: "/",
    maxAge: LOCALE_COOKIE_MAX_AGE,
    sameSite: "lax",
    httpOnly: false,
    secure: isHttps,
  });
}

export function proxy(request: NextRequest) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return NextResponse.next();
  }

  const { pathname, searchParams, protocol } = request.nextUrl;
  const isHttps = protocol === "https:";

  // 1. Explicit ?lang= override sets preference cookie and redirects cleanly
  const rawLangParam = searchParams.get("lang")?.trim().toLowerCase();
  if (isSupportedLocale(rawLangParam)) {
    const { rest } = stripLocalePrefix(pathname);
    const targetUrl = request.nextUrl.clone();
    targetUrl.pathname = buildLocalizedPath(rawLangParam, rest);
    targetUrl.searchParams.delete("lang");
    const res = NextResponse.redirect(targetUrl, 307);
    res.headers.set("Vary", "Accept-Language, Cookie");
    setPreferenceCookie(res, rawLangParam, isHttps);
    return res;
  }

  // 2. Collapse any repeated locale prefixes (e.g. /es/es/docs/... -> /es/docs/...) with 301
  const segments = pathname.split("/").filter(Boolean);
  const hasRepeatedLocalePrefix =
    segments.length >= 2 &&
    isSupportedLocale(segments[0]) &&
    isSupportedLocale(segments[1]);
  const { locale: pathLocale, rest } = stripLocalePrefix(pathname);
  if (hasRepeatedLocalePrefix && pathLocale !== null) {
    const targetUrl = request.nextUrl.clone();
    targetUrl.pathname = buildLocalizedPath(pathLocale, rest);
    const res = NextResponse.redirect(targetUrl, 301);
    res.headers.set("Vary", "Accept-Language, Cookie");
    return res;
  }

  // 3. Canonicalize /en and /en/... back to unprefixed English routes
  if (pathLocale === "en") {
    const targetUrl = request.nextUrl.clone();
    targetUrl.pathname = rest;
    const res = NextResponse.redirect(targetUrl, 307);
    res.headers.set("Vary", "Accept-Language, Cookie");
    setPreferenceCookie(res, "en", isHttps);
    return res;
  }

  // 3. Already on a non-English localized path (fr, de, es, pl, it)
  if (pathLocale !== null) {
    return NextResponse.next();
  }

  // 4. Unprefixed English entry points: honor saved cookie first, else Accept-Language
  if (
    pathname === "/" ||
    pathname === "/docs" ||
    pathname.startsWith("/docs/")
  ) {
    const cookieVal = request.cookies
      .get(LOCALE_COOKIE_NAME)
      ?.value?.trim()
      .toLowerCase();

    if (isSupportedLocale(cookieVal)) {
      if (cookieVal === "en") {
        return NextResponse.next();
      }
      const targetUrl = request.nextUrl.clone();
      targetUrl.pathname = buildLocalizedPath(cookieVal, pathname);
      const res = NextResponse.redirect(targetUrl, 307);
      res.headers.set("Vary", "Accept-Language, Cookie");
      return res;
    }

    const detected = detectLocaleFromAcceptLanguage(
      request.headers.get("accept-language")
    );
    if (detected === "en") {
      return NextResponse.next();
    }

    const targetUrl = request.nextUrl.clone();
    targetUrl.pathname = buildLocalizedPath(detected, pathname);
    const res = NextResponse.redirect(targetUrl, 307);
    res.headers.set("Vary", "Accept-Language, Cookie");
    return res;
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/docs",
    "/docs/:path*",
    "/en",
    "/en/:path*",
    "/fr",
    "/fr/:path*",
    "/de",
    "/de/:path*",
    "/es",
    "/es/:path*",
    "/pl",
    "/pl/:path*",
    "/it",
    "/it/:path*",
  ],
};

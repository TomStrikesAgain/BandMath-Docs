import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { KbLandingClient } from "@/components/KbLandingClient";
import {
  SUPPORTED_LOCALES,
  SupportedLocale,
  UI_STRINGS,
  normalizeLocale,
} from "@/lib/kb";
import { buildHomeMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return SUPPORTED_LOCALES.filter((l) => l !== "en").map((locale) => ({
    locale,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  if (!SUPPORTED_LOCALES.includes(rawLocale as SupportedLocale)) {
    return {};
  }
  const locale = normalizeLocale(rawLocale);
  const ui = UI_STRINGS[locale] || UI_STRINGS.en;
  return buildHomeMetadata(locale, ui.hubTitle, ui.hubSubtitle);
}

export default async function LocalizedHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!SUPPORTED_LOCALES.includes(rawLocale as SupportedLocale)) {
    notFound();
  }
  const locale = normalizeLocale(rawLocale);
  return <KbLandingClient locale={locale} />;
}

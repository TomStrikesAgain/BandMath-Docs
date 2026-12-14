import React from "react";
import type { Metadata } from "next";
import { KbLandingClient } from "@/components/KbLandingClient";
import { UI_STRINGS } from "@/lib/kb";
import { buildHomeMetadata } from "@/lib/seo";

export function generateMetadata(): Metadata {
  const ui = UI_STRINGS.en;
  return buildHomeMetadata("en", ui.hubTitle, ui.hubSubtitle);
}

export default function HomePage() {
  return <KbLandingClient locale="en" />;
}

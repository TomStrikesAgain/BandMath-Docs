"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import {
  installDocsErrorListeners,
  sendDocsTelemetryEvent,
} from "../lib/docsTelemetry";

export default function DocsTelemetryBeacon() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname) return;
    sendDocsTelemetryEvent({
      event_type: "pageview",
      path: pathname,
    });
  }, [pathname]);

  useEffect(() => {
    return installDocsErrorListeners();
  }, []);

  return null;
}

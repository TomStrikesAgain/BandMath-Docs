export const APP_STORE_URL = "https://apps.apple.com/app/id6823087236";
export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.mycompany.bandmath";
export const WEB_APP_URL = "https://app.itsbandmath.com";

export interface SmartAppNavigatorLike {
  userAgent?: string;
  platform?: string;
  maxTouchPoints?: number;
}

/**
 * Resolve the device-appropriate BandMath launch destination (App Store,
 * Play Store, or Web App), defaulting to the web app when navigator is unavailable.
 */
export function getSmartAppLaunchUrl(
  nav: SmartAppNavigatorLike | undefined = typeof window !== "undefined"
    ? window.navigator
    : undefined
): string {
  if (!nav) return WEB_APP_URL;
  const ua = (nav.userAgent || "").toLowerCase();
  const isIOS =
    /iphone|ipad|ipod/.test(ua) ||
    (nav.platform === "MacIntel" && (nav.maxTouchPoints || 0) > 1);
  if (isIOS) {
    return APP_STORE_URL;
  }
  if (/android/.test(ua)) {
    return PLAY_STORE_URL;
  }
  return WEB_APP_URL;
}

const STORAGE_KEY_PREFIX = "bandmath_kb_sidebar_scroll_";

/**
 * In-memory fallback cache so SPA navigations preserve sidebar scroll even when
 * sessionStorage is unavailable (e.g., restricted environments or unit tests).
 */
const sidebarScrollCache = new Map<string, number>();

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export interface SidebarScrollBoundsParams {
  currentScrollTop: number;
  containerTop: number;
  containerBottom: number;
  containerHeight: number;
  activeTop: number;
  activeBottom: number;
  activeHeight: number;
  tolerance?: number;
}

export function getSidebarScrollStorageKey(locale: string): string {
  return `${STORAGE_KEY_PREFIX}${locale}`;
}

function resolveStorage(explicitStorage?: StorageLike | null): StorageLike | null {
  if (explicitStorage !== undefined) {
    return explicitStorage;
  }
  if (typeof window === "undefined") {
    return null;
  }
  try {
    return window.sessionStorage ?? null;
  } catch {
    return null;
  }
}

function normalizeScrollTop(value: unknown): number | null {
  const numeric = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(numeric)) {
    return null;
  }
  return Math.max(0, Math.round(numeric));
}

export function readSavedSidebarScrollTop(
  locale: string,
  storage?: StorageLike | null
): number | null {
  const key = getSidebarScrollStorageKey(locale);
  const resolvedStorage = resolveStorage(storage);

  if (resolvedStorage) {
    try {
      const raw = resolvedStorage.getItem(key);
      if (raw !== null) {
        const parsed = normalizeScrollTop(raw);
        if (parsed !== null) {
          sidebarScrollCache.set(key, parsed);
          return parsed;
        }
      }
    } catch {
      // Fall back to in-memory cache when storage access throws.
    }
  }

  return sidebarScrollCache.get(key) ?? null;
}

export function writeSavedSidebarScrollTop(
  locale: string,
  scrollTop: number,
  storage?: StorageLike | null
): number | null {
  const normalized = normalizeScrollTop(scrollTop);
  if (normalized === null) {
    return null;
  }

  const key = getSidebarScrollStorageKey(locale);
  sidebarScrollCache.set(key, normalized);

  const resolvedStorage = resolveStorage(storage);
  if (resolvedStorage) {
    try {
      resolvedStorage.setItem(key, String(normalized));
    } catch {
      // Ignore quota/security errors; in-memory cache remains updated.
    }
  }

  return normalized;
}

export function clearSidebarScrollCacheForTests(): void {
  sidebarScrollCache.clear();
}

/**
 * Returns a new scrollTop only when the active sidebar item falls outside the
 * visible sidebar container bounds; returns null when already visible so the
 * user's scroll position stays untouched.
 */
export function computeNextSidebarScrollTop({
  currentScrollTop,
  containerTop,
  containerBottom,
  containerHeight,
  activeTop,
  activeBottom,
  activeHeight,
  tolerance = 4,
}: SidebarScrollBoundsParams): number | null {
  if (
    activeTop >= containerTop - tolerance &&
    activeBottom <= containerBottom + tolerance
  ) {
    return null;
  }

  const relativeTop = activeTop - containerTop + currentScrollTop;
  return Math.max(
    0,
    Math.round(relativeTop - containerHeight / 2 + activeHeight / 2)
  );
}

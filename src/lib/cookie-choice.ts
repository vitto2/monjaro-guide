import type { CookieCategory, CookieItem } from "@/content/legal/cookies";

export const OPTIONAL_CATEGORIES = ["analytics", "marketing"] as const;
export type OptionalCategory = (typeof OPTIONAL_CATEGORIES)[number];

/** The record of what the person decided: for which version of the list, and when. */
export type CookieChoice = Record<OptionalCategory, boolean> & {
  version: string;
  decidedAt: string;
};

/** After this long the app asks again. */
const VALID_FOR_MS = 180 * 24 * 60 * 60 * 1000;

/** Optional categories that are really in use. Empty means there is nothing to ask. */
export const categoriesInUse = (items: readonly CookieItem[]) =>
  OPTIONAL_CATEGORIES.filter((category) => items.some((item) => item.category === category));

export const makeChoice = (
  version: string,
  allowed: readonly OptionalCategory[],
  now = new Date(),
): CookieChoice => ({
  version,
  decidedAt: now.toISOString(),
  analytics: allowed.includes("analytics"),
  marketing: allowed.includes("marketing"),
});

/** Null when nobody decided yet, the list changed, the choice is old or the text is damaged. */
export function readChoice(
  stored: string | null,
  version: string,
  now = new Date(),
): CookieChoice | null {
  try {
    const value = JSON.parse(stored ?? "null") as Partial<CookieChoice> | null;
    const age = now.getTime() - Date.parse(value?.decidedAt ?? "");
    if (value?.version !== version || !(age >= 0 && age < VALID_FOR_MS)) return null;
    return {
      version,
      decidedAt: value.decidedAt ?? "",
      analytics: value.analytics === true,
      marketing: value.marketing === true,
    };
  } catch {
    return null;
  }
}

/** Off until there is an explicit yes. */
export const isAllowed = (category: CookieCategory, choice: CookieChoice | null) =>
  category === "essential" || choice?.[category] === true;

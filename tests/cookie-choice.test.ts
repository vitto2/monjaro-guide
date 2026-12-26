import { describe, expect, it } from "vitest";
import { COOKIES, type CookieItem } from "@/content/legal/cookies";
import { categoriesInUse, isAllowed, makeChoice, readChoice } from "@/lib/cookie-choice";

const now = new Date("2026-06-01T12:00:00Z");
const daysLater = (days: number) => new Date(now.getTime() + days * 24 * 60 * 60 * 1000);
/** Invented, only to exercise the rules: the app has none. */
const example: CookieItem = {
  name: "_exemplo",
  category: "analytics",
  provider: "Exemplo",
  purpose: "Exemplo",
  duration: "Exemplo",
};

describe("cookie consent", () => {
  it("asks only when there is something optional", () => {
    expect(categoriesInUse(COOKIES)).toEqual([]);
    expect(categoriesInUse([...COOKIES, example])).toEqual(["analytics"]);
  });

  it("keeps everything optional off until there is an explicit yes", () => {
    expect(isAllowed("essential", null)).toBe(true);
    expect(isAllowed("analytics", null)).toBe(false);
    expect(isAllowed("marketing", null)).toBe(false);
  });

  it("separates accepting all, only one and none", () => {
    const allowed = (choice: ReturnType<typeof makeChoice>) =>
      (["analytics", "marketing"] as const).filter((category) => isAllowed(category, choice));
    expect(allowed(makeChoice("1", ["analytics", "marketing"]))).toEqual([
      "analytics",
      "marketing",
    ]);
    expect(allowed(makeChoice("1", ["analytics"]))).toEqual(["analytics"]);
    expect(allowed(makeChoice("1", []))).toEqual([]);
  });

  it("remembers the choice, with its date, and asks again after 180 days or when the list changes", () => {
    const stored = JSON.stringify(makeChoice("1", ["analytics"], now));
    expect(readChoice(stored, "1", daysLater(179))).toMatchObject({
      analytics: true,
      marketing: false,
      decidedAt: now.toISOString(),
    });
    expect(readChoice(stored, "1", daysLater(180))).toBeNull();
    expect(readChoice(stored, "2", now)).toBeNull();
  });

  it.each([null, "", "not json", "{}", '{"version":"1"}', '{"version":"1","decidedAt":"x"}'])(
    "treats %s as no choice",
    (stored) => {
      expect(readChoice(stored, "1", now)).toBeNull();
    },
  );
});

import { globSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { EMERGENCY_CALL, EMERGENCY_SIGNS } from "@/content/clinical/emergency";
import { LEAFLET_RULES } from "@/content/clinical/rules";
import { clinicalItemSchema } from "@/content/clinical/schema";

const items = [EMERGENCY_CALL, ...EMERGENCY_SIGNS];

describe("clinical content", () => {
  it("rejects an item without a source or without a status", () => {
    expect(clinicalItemSchema.safeParse(EMERGENCY_CALL).success).toBe(true);
    for (const field of ["source", "review"]) {
      const incomplete = { ...EMERGENCY_CALL, [field]: undefined };
      expect(clinicalItemSchema.safeParse(incomplete).success, field).toBe(false);
    }
  });

  it("rejects a reviewed item that does not say who reviewed it", () => {
    const anonymous = { ...EMERGENCY_CALL, review: { status: "reviewed" } };
    expect(clinicalItemSchema.safeParse(anonymous).success).toBe(false);
  });

  it("uses each id once", () => {
    expect(new Set(items.map((item) => item.id)).size).toBe(items.length);
  });

  it.each(items)("$id never reassures or changes the dose", ({ title, text }) => {
    expect(`${title} ${text}`).not.toMatch(
      /tudo bem|é normal|não se preocupe|(aument|reduz|diminu)\w* a dose/i,
    );
  });

  it("describes signs the leaflet does not describe only from an official source", () => {
    const supported = items.filter(({ support }) => support);
    expect(supported.map(({ id }) => id)).toEqual(
      expect.arrayContaining(["abdominal-pain", "dehydration", "hypoglycemia"]),
    );
    for (const { id, support } of supported)
      expect(new URL(support!.source.url).hostname, id).toMatch(/^(www\.gov\.br|cvv\.org\.br)$/);
  });

  it("keeps every item as a draft until a health professional reviews it", () => {
    for (const { id, review } of items) expect(review.status, id).toBe("draft");
  });

  it.each(["pen", "vial"] as const)("quotes the %s leaflet, still as a draft", (presentation) => {
    for (const rule of Object.values(LEAFLET_RULES[presentation])) {
      expect(rule.presentations).toEqual([presentation]);
      expect(rule.review.status).toBe("draft");
      expect(rule.text, "the brand appears only in the source").not.toMatch(/mounjaro/i);
    }
  });
});

describe("app text around the leaflet", () => {
  // Quotes live in src/content/clinical. Nothing written for a screen may sound like an order.
  const screens = globSync("src/{app,components,lib}/**/*.{ts,tsx}");

  it.each(screens)("%s never tells anyone to change, take or skip a dose", (file) => {
    expect(readFileSync(file, "utf8")).not.toMatch(
      /(aument|reduz|diminu)\w* (a|sua|de) dose|pode aumentar|\b(aplique|pule|tome)\b|tudo bem/i,
    );
  });
});

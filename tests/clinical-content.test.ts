import { describe, expect, it } from "vitest";
import { EMERGENCY_CALL, EMERGENCY_SIGNS } from "@/content/clinical/emergency";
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
});

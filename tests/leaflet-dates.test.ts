import { describe, expect, it } from "vitest";
import { fourWeeksAtDose, minimumIntervalEnd, missedDoseWindow } from "@/lib/leaflet-dates";

const last = new Date("2026-01-01T12:00:00.000Z");
const at = (iso: string) => missedDoseWindow(last, new Date(iso)).status;

describe("leaflet periods, at the exact limit", () => {
  it("counts 96 hours from the day the dose was due", () => {
    const { dueAt, deadline } = missedDoseWindow(last, last);
    expect(dueAt.toISOString()).toBe("2026-01-08T12:00:00.000Z");
    expect(deadline.toISOString()).toBe("2026-01-12T12:00:00.000Z");
  });

  it.each([
    ["2026-01-08T12:00:00.000Z", "before"],
    ["2026-01-08T12:00:00.001Z", "within"],
    ["2026-01-12T12:00:00.000Z", "within"],
    ["2026-01-12T12:00:00.001Z", "after"],
  ])("at %s the period is %s", (now, status) => {
    expect(at(now)).toBe(status);
  });

  it("counts 72 hours between doses", () => {
    expect(minimumIntervalEnd(last).toISOString()).toBe("2026-01-04T12:00:00.000Z");
  });

  it("counts 4 weeks at the current dose", () => {
    expect(fourWeeksAtDose("2026-01-01")).toBe("2026-01-29");
  });
});

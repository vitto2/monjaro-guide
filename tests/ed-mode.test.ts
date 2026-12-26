import { describe, expect, it } from "vitest";
import { canShowMetric, type SensitiveMetric } from "@/lib/ed-mode";

const METRICS: SensitiveMetric[] = ["weight", "proteinAmount", "dayStreak"];

describe("canShowMetric", () => {
  it.each(METRICS)("hides %s when Modo ED is on", (metric) => {
    expect(canShowMetric(metric, true)).toBe(false);
  });

  it.each(METRICS)("shows %s when Modo ED is off", (metric) => {
    expect(canShowMetric(metric, false)).toBe(true);
  });
});

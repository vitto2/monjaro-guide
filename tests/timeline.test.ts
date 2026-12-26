import { describe, expect, it } from "vitest";
import { withNow } from "@/lib/timeline";

const points = [
  { label: "first", at: "2026-01-01T09:00", text: "" },
  { label: "second", at: "2026-01-08T09:00", text: "" },
];
const labels = (now: string, list = points) =>
  withNow(list, new Date(now), "").map(({ label }) => label);

describe("withNow", () => {
  it("puts now in order, in Brasília time", () => {
    expect(labels("2026-01-08T11:59:00Z")).toEqual(["first", "Agora", "second"]);
    expect(labels("2026-01-08T12:01:00Z")).toEqual(["first", "second", "Agora"]);
  });

  it("puts now after a plain day that is today", () => {
    const days = [
      { label: "today", at: "2026-01-08", text: "" },
      { label: "tomorrow", at: "2026-01-09", text: "" },
    ];
    expect(labels("2026-01-09T02:59:00Z", days)).toEqual(["today", "Agora", "tomorrow"]);
  });

  it("knows the weekday of each point and marks only now", () => {
    const entries = withNow(points, new Date("2026-01-03T15:00:00Z"), "x");
    expect(entries.map(({ weekday }) => weekday)).toEqual([4, 6, 4]);
    expect(entries.map(({ isNow }) => isNow)).toEqual([false, true, false]);
  });
});

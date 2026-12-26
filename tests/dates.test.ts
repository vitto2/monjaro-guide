import { describe, expect, it } from "vitest";
import {
  addDays,
  daysBetween,
  formatDateTime,
  formatShortWeekday,
  parseLocalDateTime,
  toLocalDate,
  toLocalDateTime,
} from "@/lib/dates";
import { weekSince } from "@/lib/week";

describe("Brasília time", () => {
  it("keeps the calendar day of São Paulo, not of the server", () => {
    expect(toLocalDate(new Date("2026-01-02T02:59:00Z"))).toBe("2026-01-01");
    expect(toLocalDate(new Date("2026-01-02T03:00:00Z"))).toBe("2026-01-02");
  });

  it("reads and writes the same time", () => {
    expect(parseLocalDateTime("2026-01-01T09:00")?.toISOString()).toBe("2026-01-01T12:00:00.000Z");
    expect(toLocalDateTime(new Date("2026-01-01T03:00:00Z"))).toBe("2026-01-01T00:00");
  });

  it("respects daylight saving time, used in Brazil until 2019", () => {
    expect(parseLocalDateTime("2018-12-01T09:00")?.toISOString()).toBe("2018-12-01T11:00:00.000Z");
  });

  it.each([
    "",
    "2026-02-30T10:00",
    "2026-01-01T25:00",
    "2026-01-01",
    "2018-11-04T00:30", // Skipped when the clocks moved forward.
  ])("refuses %s", (value) => {
    expect(parseLocalDateTime(value)).toBeNull();
  });

  it("writes dates in Portuguese", () => {
    expect(formatDateTime(new Date("2026-01-08T12:05:00Z"))).toBe(
      "quinta-feira, 08/01/2026, às 09:05",
    );
    expect(formatShortWeekday("2026-01-10")).toBe("sáb");
  });
});

describe("calendar days", () => {
  it("crosses months and leap years", () => {
    expect(addDays("2028-02-28", 2)).toBe("2028-03-01");
    expect(daysBetween("2025-12-31", "2026-01-07")).toBe(7);
  });

  it("starts the week on the injection day and marks today", () => {
    const { days, daysSince } = weekSince("2026-01-01", "2026-01-03");
    expect(daysSince).toBe(2);
    expect(days).toHaveLength(7);
    expect(days[0]).toEqual({ date: "2026-01-01", number: 1, isToday: false });
    expect(days.filter((day) => day.isToday).map((day) => day.number)).toEqual([3]);
  });

  it("marks no day as today after the week is over", () => {
    expect(weekSince("2026-01-01", "2026-01-08").days.some((day) => day.isToday)).toBe(false);
  });
});

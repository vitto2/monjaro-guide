import { toLocalDateTime, weekdayOf } from "./dates";

export type TimelinePoint = { label: string; at: string; text: string };
export type TimelineEntry = TimelinePoint & { weekday: number; isNow: boolean };

/**
 * Puts "now" between the dates, in order. "at" is a local date or date and time; both compare
 * correctly as text. It only orders dates and says nothing about them.
 */
export function withNow(points: TimelinePoint[], now: Date, nowText: string): TimelineEntry[] {
  const at = toLocalDateTime(now);
  const entry = (point: TimelinePoint, isNow: boolean) => ({
    ...point,
    isNow,
    weekday: weekdayOf(point.at.slice(0, 10)),
  });
  // A plain day only counts as past once it is over.
  const isPast = (point: TimelinePoint) => point.at < at.slice(0, point.at.length);
  const isSame = (point: TimelinePoint) => point.at === at.slice(0, point.at.length);
  const before = points.filter((point) => isPast(point) || isSame(point));
  const after = points.filter((point) => !before.includes(point));
  return [
    ...before.map((point) => entry(point, false)),
    entry({ label: "Agora", at, text: nowText }, true),
    ...after.map((point) => entry(point, false)),
  ];
}

import { addDays, daysBetween } from "./dates";

export type WeekDay = { date: string; number: number; isToday: boolean };

/** Seven days that start on the injection day. After them, no day is marked as today. */
export function weekSince(injectionDate: string, today: string) {
  const daysSince = daysBetween(injectionDate, today);
  const days: WeekDay[] = Array.from({ length: 7 }, (_, index) => ({
    date: addDays(injectionDate, index),
    number: index + 1,
    isToday: index === daysSince,
  }));
  return { days, daysSince };
}

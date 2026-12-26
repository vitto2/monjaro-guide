import { addDays } from "./dates";

/*
 * Only dates. These functions compare what the person recorded with the periods printed in the
 * leaflet (src/content/clinical/rules.ts). They never say what to do.
 */
const HOUR_MS = 60 * 60 * 1000;
export const WEEK_HOURS = 7 * 24;
export const MISSED_DOSE_HOURS = 96;
export const MIN_INTERVAL_HOURS = 72;
export const DAYS_AT_DOSE = 4 * 7;

const addHours = (instant: Date, hours: number) => new Date(instant.getTime() + hours * HOUR_MS);

/** "before": the week is not over. "within": up to 96 hours after it. "after": more than that. */
export type WindowStatus = "before" | "within" | "after";

export function missedDoseWindow(lastInjection: Date, now: Date) {
  const dueAt = addHours(lastInjection, WEEK_HOURS);
  const deadline = addHours(dueAt, MISSED_DOSE_HOURS);
  const status: WindowStatus = now <= dueAt ? "before" : now <= deadline ? "within" : "after";
  return { dueAt, deadline, status };
}

export const minimumIntervalEnd = (lastInjection: Date) =>
  addHours(lastInjection, MIN_INTERVAL_HOURS);

export const fourWeeksAtDose = (doseStartedOn: string) => addDays(doseStartedOn, DAYS_AT_DOSE);

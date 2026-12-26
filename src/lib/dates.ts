/*
 * Calendar days are "YYYY-MM-DD" and form times are "YYYY-MM-DDTHH:mm", both in Brasília time,
 * whatever the time zone of the phone or of the server.
 */
export const TIME_ZONE = "America/Sao_Paulo";

const DAY_MS = 24 * 60 * 60 * 1000;

const clock = new Intl.DateTimeFormat("sv-SE", {
  timeZone: TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
});

export const toLocalDateTime = (instant: Date) => clock.format(instant).replace(" ", "T");
export const toLocalDate = (instant: Date) => toLocalDateTime(instant).slice(0, 10);

/** Returns null for a time that does not exist, such as February 30th or a skipped hour. */
export function parseLocalDateTime(value: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value)) return null;
  const asUtc = Date.parse(`${value}:00Z`);
  if (Number.isNaN(asUtc)) return null;
  // The offset is looked up twice because it can change between the guess and the real instant.
  const offsetAt = (time: number) => Date.parse(`${toLocalDateTime(new Date(time))}:00Z`) - time;
  const guess = asUtc - offsetAt(asUtc);
  const instant = new Date(asUtc - offsetAt(guess));
  return toLocalDateTime(instant) === value ? instant : null;
}

const dayNumber = (date: string) => Date.parse(`${date}T00:00:00Z`) / DAY_MS;

export const addDays = (date: string, days: number) =>
  new Date((dayNumber(date) + days) * DAY_MS).toISOString().slice(0, 10);

export const daysBetween = (from: string, to: string) => dayNumber(to) - dayNumber(from);

export const formatDate = (date: string) => date.split("-").reverse().join("/");

const weekday = (style: "short" | "long") =>
  new Intl.DateTimeFormat("pt-BR", { timeZone: "UTC", weekday: style });
const shortWeekday = weekday("short");
const longWeekday = weekday("long");
const noon = (date: string) => new Date(`${date}T12:00:00Z`);

/** 0 is Sunday. */
export const weekdayOf = (date: string) => noon(date).getUTCDay();

export const formatShortWeekday = (date: string) =>
  shortWeekday.format(noon(date)).replace(".", "");
export const formatLongWeekday = (date: string) => longWeekday.format(noon(date));

const monthAndYear = new Intl.DateTimeFormat("pt-BR", {
  timeZone: "UTC",
  month: "long",
  year: "numeric",
});
export const formatMonth = (date: string) => monthAndYear.format(noon(date));

const longDay = new Intl.DateTimeFormat("pt-BR", {
  timeZone: "UTC",
  weekday: "long",
  day: "numeric",
  month: "long",
});
/** "quinta-feira, 8 de janeiro" */
export const formatLongDay = (date: string) => longDay.format(noon(date));

export const formatTime = (instant: Date) => toLocalDateTime(instant).slice(11);

/** "quinta-feira, 08/01/2026, às 09:00" */
export function formatDateTime(instant: Date) {
  const [date = "", time = ""] = toLocalDateTime(instant).split("T");
  return `${formatLongWeekday(date)}, ${formatDate(date)}, às ${time}`;
}

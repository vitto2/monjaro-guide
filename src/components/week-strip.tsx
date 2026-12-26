import type { ReactNode } from "react";
import { formatLongWeekday, formatShortWeekday } from "@/lib/dates";
import { weekSince, type WeekDay } from "@/lib/week";

/** Signature element: seven days that start on the injection day, not on Monday. */
export function WeekStrip({ days, children }: { days: WeekDay[]; children: ReactNode }) {
  return (
    <figure>
      <ol className="grid grid-cols-7 gap-1 sm:gap-2">
        {days.map(({ date, number, isToday }) => {
          const isInjectionDay = number === 1;
          return (
            <li
              key={date}
              aria-current={isToday ? "date" : undefined}
              className={`flex h-20 flex-col justify-between rounded-lg px-1.5 py-2 sm:h-24 sm:px-3 ${
                isInjectionDay ? "bg-marker" : "bg-surface"
              } ${isToday ? "ring-3 ring-primary" : ""}`}
            >
              <span aria-hidden="true" className="text-sm font-semibold">
                {formatShortWeekday(date)}
              </span>
              <span
                aria-hidden="true"
                className={`text-section font-bold ${isInjectionDay || isToday ? "" : "text-muted"}`}
              >
                {number}
              </span>
              <span className="sr-only">
                Dia {number}, {formatLongWeekday(date)}
                {isInjectionDay ? ", dia da caneta" : ""}
                {isToday ? ", hoje" : ""}
              </span>
            </li>
          );
        })}
      </ol>
      <figcaption className="mt-3 text-sm text-muted">{children}</figcaption>
    </figure>
  );
}

// A Thursday. Any past week works, because only the weekdays are shown.
const EXAMPLE = weekSince("2026-01-01", "2025-12-31").days;

export function WeekStripExample() {
  return (
    <WeekStrip days={EXAMPLE}>
      Exemplo de quem aplica às quintas: o dia 1 é o dia da caneta, em amarelo.
    </WeekStrip>
  );
}

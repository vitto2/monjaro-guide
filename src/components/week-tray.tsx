import { Syringe } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { formatLongWeekday, formatShortWeekday } from "@/lib/dates";
import { weekSince, type WeekDay } from "@/lib/week";

/**
 * Signature element: the week as an instrument that starts on the injection day, not on Monday.
 * It only says where the week is. When the screen opens, the light goes from the injection day to
 * today. Color is never the only sign: the injection day has a syringe, and today says "hoje".
 * Letters follow the width of the instrument, so seven days always fit.
 */
export function WeekTray({ days, children }: { days: WeekDay[]; children: ReactNode }) {
  const today = days.findIndex(({ isToday }) => isToday);
  return (
    <div className="@container w-full rounded-[1.625rem] border border-deep-figure bg-deep-panel">
      <div className="p-2.5">
        <div className="relative rounded-2xl bg-deep px-1 py-2">
          {today >= 0 && (
            <div aria-hidden="true" className="absolute inset-x-1 inset-y-2">
              <div
                style={{ left: `${(today * 100) / 7}%`, "--days-passed": today } as CSSProperties}
                className="absolute inset-y-0 w-1/7 animate-glide px-0.5"
              >
                <div className="h-full rounded-xl bg-accent shadow-[0_0_1.75rem_color-mix(in_srgb,var(--color-accent)_55%,transparent)]" />
              </div>
            </div>
          )}
          <ol className="relative grid grid-cols-7 text-center font-display">
            {days.map(({ date, number, isToday }, index) => (
              <li
                key={date}
                aria-current={isToday ? "date" : undefined}
                className={`flex flex-col items-center gap-0.5 py-2 ${isToday ? "animate-lit text-foreground" : "text-deep-text"}`}
              >
                <span className="sr-only">
                  Dia {number}, {formatLongWeekday(date)}
                  {number === 1 ? ", dia da caneta" : ""}
                  {isToday ? ", hoje" : ""}
                </span>
                <span aria-hidden="true" className="text-[min(0.875rem,4.3cqw)]">
                  {formatShortWeekday(date)}
                </span>
                <span
                  aria-hidden="true"
                  className={`text-[min(1.375rem,6.4cqw)] leading-tight tabular-nums ${
                    isToday ? "font-semibold" : index < today || today < 0 ? "text-surface" : ""
                  }`}
                >
                  {Number(date.slice(8))}
                </span>
                <span
                  aria-hidden="true"
                  className="flex min-h-5 flex-col items-center text-[min(0.8125rem,4.1cqw)] leading-5 font-semibold"
                >
                  {number === 1 && (
                    <Syringe
                      strokeWidth={2}
                      className={`my-0.5 size-4 ${isToday ? "" : "text-accent"}`}
                    />
                  )}
                  {isToday && "hoje"}
                </span>
              </li>
            ))}
          </ol>
        </div>
        <div className="px-3 pt-4 pb-3">{children}</div>
      </div>
    </div>
  );
}

/** Big reading of the instrument. It shrinks with the instrument, never with the letter size. */
export function WeekPosition({
  as: Tag = "p",
  value,
  note,
  detail,
}: {
  as?: "h1" | "p";
  value: string;
  note: string;
  detail?: string;
}) {
  return (
    <Tag className="flex flex-wrap items-end justify-between gap-x-4 gap-y-3">
      <span className="font-display text-[min(5.25rem,23cqw)] leading-[0.9] font-normal tracking-[-0.05em] whitespace-nowrap">
        {value}
      </span>{" "}
      <span className="pb-1 font-sans text-[min(1rem,5cqw)] leading-snug font-normal tracking-normal">
        {note}
        {detail && <span className="block text-deep-text">{detail}</span>}
      </span>
    </Tag>
  );
}

// A Thursday. Any past week works, because only the weekdays are shown.
const EXAMPLE = weekSince("2026-12-17", "2026-12-19").days;

export function WeekTrayExample() {
  return (
    <figure className="mx-auto w-full max-w-md">
      <WeekTray days={EXAMPLE}>
        <WeekPosition value="Dia 3" note="da sua semana" />
      </WeekTray>
      <figcaption className="mt-4 text-center text-sm text-balance text-deep-text">
        Exemplo de quem aplica às quintas-feiras.
      </figcaption>
    </figure>
  );
}

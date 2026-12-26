import { Syringe } from "lucide-react";
import type { ReactNode } from "react";
import { formatLongWeekday, formatShortWeekday, weekdayOf } from "@/lib/dates";
import { weekSince, type WeekDay } from "@/lib/week";
import { SunShape } from "./illustrations";

/** Center of each day on the arc, in percent of the box. */
const POSITIONS = Array.from({ length: 7 }, (_, index) => {
  const angle = Math.PI - (index * Math.PI) / 6;
  return {
    left: `${(50 + 41 * Math.cos(angle)).toFixed(2)}%`,
    top: `${(80 - 64 * Math.sin(angle)).toFixed(2)}%`,
  };
});

/**
 * Signature element: the week as an arc that starts on the injection day, not on Monday. The
 * color belongs to the weekday and says nothing about the medicine. Day 1 has its own shape,
 * and today is dark, larger and says "hoje".
 */
export function WeekArc({ days, children }: { days: WeekDay[]; children: ReactNode }) {
  return (
    <div className="@container relative mx-auto aspect-[10/6.6] w-full max-w-md">
      <div className="absolute inset-x-[24%] top-[40%] flex flex-col items-center text-center">
        {children}
      </div>
      <ol>
        {days.map(({ date, number, isToday }, index) => {
          const isInjectionDay = number === 1;
          const color = `var(--color-day-${weekdayOf(date)})`;
          const fill = isToday ? "var(--color-foreground)" : color;
          return (
            <li
              key={date}
              aria-current={isToday ? "date" : undefined}
              style={{ ...POSITIONS[index], animationDelay: `${index * 45}ms` }}
              className="absolute flex aspect-square w-[15%] -translate-1/2 animate-pop items-center justify-center"
            >
              {isInjectionDay ? (
                <>
                  <SunShape fill="var(--color-surface)" className="absolute size-[140%]" />
                  <SunShape fill={fill} className="absolute size-[126%]" />
                </>
              ) : (
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: fill }}
                  className={`absolute rounded-full ring-3 ring-surface ${isToday ? "-inset-1.5" : "inset-0"}`}
                />
              )}
              <span
                aria-hidden="true"
                className={`relative flex flex-col items-center font-display text-[min(1.125rem,4.4cqw)] leading-none font-bold ${isToday ? "text-surface" : ""}`}
              >
                {isInjectionDay && <Syringe className="mb-0.5 size-[1em]" />}
                {isToday ? "hoje" : formatShortWeekday(date)}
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
    </div>
  );
}

// A Thursday. Any past week works, because only the weekdays are shown.
const EXAMPLE = weekSince("2026-01-01", "2026-01-03").days;

export function WeekArcExample() {
  return (
    <figure>
      <WeekArc days={EXAMPLE}>
        <span className="font-display text-[min(3.75rem,15cqw)] leading-tight font-extrabold">
          Dia 3
        </span>
        <span className="text-[min(1.125rem,4.8cqw)] font-semibold">da sua semana</span>
      </WeekArc>
      <figcaption className="mt-4 text-center text-sm text-balance">
        Exemplo de quem aplica às quintas. Cada dia da semana tem a sua cor.
      </figcaption>
    </figure>
  );
}

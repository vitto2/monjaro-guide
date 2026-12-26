import { Syringe } from "lucide-react";
import type { ReactNode } from "react";
import { formatLongWeekday, formatShortWeekday } from "@/lib/dates";
import { weekSince, type WeekDay } from "@/lib/week";

const CENTER = { x: 170, y: 172 };
const RADIUS = 132;
const STEP = 180 / 7;
const GAP = 3.5;
/** Milliseconds between one day and the next while the gauge fills up. */
const DRAW = 150;

/** Rounded so the server and the browser write the same number. */
function pointAt(degrees: number, radius: number) {
  const angle = (degrees * Math.PI) / 180;
  return {
    x: Number((CENTER.x - radius * Math.cos(angle)).toFixed(2)),
    y: Number((CENTER.y - radius * Math.sin(angle)).toFixed(2)),
  };
}

function segment(index: number) {
  const from = pointAt(index * STEP + GAP / 2, RADIUS);
  const to = pointAt((index + 1) * STEP - GAP / 2, RADIUS);
  return `M${from.x} ${from.y}A${RADIUS} ${RADIUS} 0 0 1 ${to.x} ${to.y}`;
}

/**
 * Signature element: the week as a gauge that starts on the injection day, not on Monday. It only
 * says where the week is, and it fills up to today when the screen opens. Color is never the only sign: the injection day has a syringe, and today
 * is thicker and says "hoje".
 */
export function WeekArc({ days, children }: { days: WeekDay[]; children: ReactNode }) {
  const todayIndex = days.findIndex(({ isToday }) => isToday);
  const passed = todayIndex === -1 ? days.length : todayIndex;
  const syringe = pointAt(STEP / 2, RADIUS - 24);

  return (
    <div className="@container relative mx-auto w-full max-w-md">
      <div className="absolute inset-x-[22%] top-[42%] flex flex-col items-center text-center">
        {children}
      </div>
      <svg viewBox="0 0 340 184" aria-hidden="true" className="w-full">
        {days.map(({ date, number, isToday }, index) => {
          const label = pointAt((index + 0.5) * STEP, RADIUS + 23);
          const color =
            number === 1
              ? "var(--color-accent)"
              : isToday
                ? "var(--color-surface)"
                : "var(--color-deep-passed)";
          return (
            <g key={date}>
              <path
                d={segment(index)}
                fill="none"
                stroke="var(--color-deep-track)"
                strokeWidth="7"
              />
              {(index <= passed || number === 1) && (
                <path
                  d={segment(index)}
                  pathLength="1"
                  fill="none"
                  stroke={color}
                  strokeWidth={isToday ? 16 : 7}
                  className="animate-draw [stroke-dasharray:1.1]"
                  style={{ animationDelay: `${300 + index * DRAW}ms` }}
                />
              )}
              <text
                x={label.x}
                y={label.y + 5}
                textAnchor="middle"
                fontSize="14"
                fontWeight={isToday ? 700 : 500}
                fill={isToday ? "var(--color-surface)" : "var(--color-deep-text)"}
              >
                {isToday ? "hoje" : formatShortWeekday(date)}
              </text>
            </g>
          );
        })}
        <Syringe
          x={syringe.x - 9}
          y={syringe.y - 9}
          width={18}
          height={18}
          strokeWidth={1.75}
          color="var(--color-accent)"
        />
      </svg>
      <ol className="sr-only">
        {days.map(({ date, number, isToday }) => (
          <li key={date} aria-current={isToday ? "date" : undefined}>
            Dia {number}, {formatLongWeekday(date)}
            {number === 1 ? ", dia da caneta" : ""}
            {isToday ? ", hoje" : ""}
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Big text in the middle of the gauge. It shrinks with the gauge, never with the letter size. */
export function WeekPosition({ value, note }: { value: string; note: string }) {
  return (
    <>
      <span className="font-display text-[min(3.75rem,15.5cqw)] leading-none font-medium tracking-tight">
        {value}
      </span>{" "}
      <span className="mt-2 font-sans text-[min(1rem,4.6cqw)] leading-snug font-normal text-deep-text">
        {note}
      </span>
    </>
  );
}

// A Thursday. Any past week works, because only the weekdays are shown.
const EXAMPLE = weekSince("2026-01-01", "2026-01-03").days;

export function WeekArcExample() {
  return (
    <figure>
      <WeekArc days={EXAMPLE}>
        <WeekPosition value="Dia 3" note="da sua semana" />
      </WeekArc>
      <figcaption className="mt-5 text-center text-sm text-balance text-deep-text">
        Exemplo de quem aplica às quintas-feiras.
      </figcaption>
    </figure>
  );
}

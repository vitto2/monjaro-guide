import type { TimelineEntry } from "@/lib/timeline";

/** Dates in order, with "now" among them. Each point has the color of its weekday. */
export function DateTimeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <ol className="flex flex-col">
      {entries.map(({ label, text, weekday, isNow }, index) => (
        <li key={label} className="relative flex gap-4 pb-5 last:pb-0">
          {index < entries.length - 1 && (
            <span
              aria-hidden="true"
              className="absolute top-3 bottom-[-0.75rem] left-[0.8125rem] w-1 bg-border"
            />
          )}
          <span
            aria-hidden="true"
            style={isNow ? undefined : { backgroundColor: `var(--color-day-${weekday})` }}
            className={`relative mt-0.5 size-7.5 shrink-0 rounded-full border-4 border-surface ${isNow ? "bg-foreground" : ""}`}
          />
          <div
            className={
              isNow ? "min-w-0 rounded-2xl bg-foreground px-4 py-2 text-surface" : "min-w-0 pt-0.5"
            }
          >
            <p className={isNow ? "text-sm" : "text-sm text-muted"}>{label}</p>
            <p className="font-semibold first-letter:uppercase">{text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

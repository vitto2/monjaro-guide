import type { TimelineEntry } from "@/lib/timeline";

/** Dates in order, with "now" among them. It only orders them. */
export function DateTimeline({
  entries,
}: {
  entries: Pick<TimelineEntry, "label" | "text" | "isNow">[];
}) {
  return (
    <ol className="flex flex-col">
      {entries.map(({ label, text, isNow }, index) => (
        <li key={label} className="relative flex gap-4 pb-5 last:pb-0">
          {index < entries.length - 1 && (
            <span
              aria-hidden="true"
              style={{ animationDelay: `${150 + index * 180}ms` }}
              className="absolute top-3 -bottom-2 left-[0.4375rem] w-px origin-top animate-grow bg-control"
            />
          )}
          <span
            aria-hidden="true"
            style={{ animationDelay: `${index * 180}ms` }}
            className={`relative mt-1 size-[0.9375rem] shrink-0 animate-mark rounded-full border-2 border-primary ${isNow ? "bg-accent" : "bg-surface"}`}
          />
          <div
            className={
              isNow ? "-mt-2 min-w-0 rounded-xl bg-primary-soft px-3 py-2 text-primary" : "min-w-0"
            }
          >
            <p className={isNow ? "text-sm font-semibold" : "text-sm text-muted"}>{label}</p>
            <p className="font-display font-medium first-letter:uppercase">{text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

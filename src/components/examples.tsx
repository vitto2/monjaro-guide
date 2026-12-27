import { BookOpen } from "lucide-react";
import { labelOf, SITES } from "@/lib/records";
import { DateTimeline } from "./date-timeline";
import { SITE_MAP_GRID, SiteMap, SITES_ON_BODY } from "./illustrations";
import { SavedMessage } from "./saved-notice";

/*
 * Small versions of real screens, with fictional records, for the presentation and the home page.
 * They are pictures: whoever uses them hides them from screen readers and says the same in text.
 */

export function RecordExample() {
  return (
    <div className="@container mx-auto w-full max-w-sm text-left font-display text-surface">
      <div className={SITE_MAP_GRID}>
        <SiteMap chosen="thigh" className="mx-auto max-h-80 w-full max-w-52" />
        <div className="grid gap-2 @[17rem]:grid-rows-3 @[17rem]:items-center">
          {SITES_ON_BODY.map((site) => (
            <span
              key={site}
              className={`flex min-h-14 items-center rounded-2xl border px-4 py-2 leading-tight font-semibold ${
                site === "thigh"
                  ? "border-accent bg-accent text-foreground"
                  : "border-deep-track bg-deep"
              }`}
            >
              {labelOf(SITES, site)}
            </span>
          ))}
        </div>
      </div>
      <div className="mt-4 animate-rise [animation-delay:700ms]">
        <SavedMessage drawDelay={900} />
      </div>
    </div>
  );
}

export function LeafletExample() {
  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-5 card p-6 text-left text-foreground">
      <DateTimeline
        entries={[
          { label: "Última aplicação", text: "Quinta-feira", isNow: false },
          { label: "Agora", text: "Sábado", isNow: true },
          { label: "7 dias depois", text: "Quinta-feira", isNow: false },
        ]}
      />
      <p className="flex items-center gap-3 border-t border-border pt-4 font-semibold text-primary">
        <BookOpen aria-hidden="true" strokeWidth={1.75} className="size-6 shrink-0" />
        Texto da bula, com a fonte
      </p>
    </div>
  );
}

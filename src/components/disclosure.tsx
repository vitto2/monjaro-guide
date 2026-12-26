import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";

/** Keeps a form or a long text out of the way until the person asks for it. */
export function Disclosure({ summary, children }: { summary: string; children: ReactNode }) {
  return (
    <details className="group rounded-3xl bg-panel">
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 rounded-3xl px-5 py-3 font-display text-lg leading-tight font-semibold text-primary transition-colors duration-150 hover:bg-primary-soft [&::-webkit-details-marker]:hidden">
        {summary}
        <ChevronDown
          aria-hidden="true"
          className="size-6 shrink-0 transition-transform duration-150 group-open:rotate-180"
        />
      </summary>
      <div className="px-5 pt-3 pb-6">{children}</div>
    </details>
  );
}

import { FileClock } from "lucide-react";
import type { ReactNode } from "react";

/** Marks text that a qualified person has not approved yet. */
export function ReviewNotice({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div
      role="note"
      className="flex gap-3 rounded-2xl bg-notice px-4 py-3 text-pretty text-notice-text"
    >
      <FileClock aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
      <div>
        <p className="font-semibold">{title}</p>
        <p>{children}</p>
      </div>
    </div>
  );
}

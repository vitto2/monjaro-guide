import type { ReactNode } from "react";

/** Marks text that a qualified person has not approved yet. */
export function ReviewNotice({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div role="note" className="rounded-xl bg-notice px-4 py-3 text-pretty text-notice-text">
      <p className="font-semibold">{title}</p>
      <p>{children}</p>
    </div>
  );
}

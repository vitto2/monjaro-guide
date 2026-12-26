import type { LucideIcon } from "lucide-react";

/** Thin icon in a quiet square, always next to its text. */
export function IconBadge({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span
      aria-hidden="true"
      className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary"
    >
      <Icon strokeWidth={1.75} className="size-5.5" />
    </span>
  );
}

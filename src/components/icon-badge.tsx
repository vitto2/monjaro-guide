import type { LucideIcon } from "lucide-react";

const TONES = {
  today: "bg-today",
  brand: "bg-primary-soft text-primary",
  emergency: "bg-emergency-soft text-emergency",
} as const;

/** Every icon outside a button sits in a soft colored shape, always next to its text. */
export function IconBadge({
  icon: Icon,
  tone = "today",
}: {
  icon: LucideIcon;
  tone?: keyof typeof TONES;
}) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex size-12 shrink-0 items-center justify-center rounded-2xl ${TONES[tone]}`}
    >
      <Icon className="size-6" fill="currentColor" fillOpacity={0.18} />
    </span>
  );
}

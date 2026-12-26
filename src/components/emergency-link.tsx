import { Phone } from "lucide-react";
import { ROUTES } from "@/config/app";

/**
 * A plain anchor on purpose: a full page load goes through the service worker,
 * so the emergency page also opens offline. A client-side <Link> would not.
 */
export function EmergencyLink() {
  return (
    <a
      href={ROUTES.emergency}
      className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-emergency px-3.5 font-display font-semibold text-emergency transition-colors duration-150 hover:bg-emergency hover:text-surface"
    >
      <Phone aria-hidden="true" strokeWidth={1.75} className="size-5 shrink-0" />
      Emergência
    </a>
  );
}

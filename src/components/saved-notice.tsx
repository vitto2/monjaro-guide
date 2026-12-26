import { Check } from "lucide-react";

export function SavedNotice({ show }: { show: boolean }) {
  return (
    <div role="status" className="empty:hidden">
      {show && (
        <p className="flex animate-appear items-center gap-3 rounded-lg bg-success-soft px-4 py-3 font-semibold text-success">
          <span
            aria-hidden="true"
            className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-success text-surface"
          >
            <Check strokeWidth={2.5} className="size-4" />
          </span>
          Registro salvo
        </p>
      )}
    </div>
  );
}

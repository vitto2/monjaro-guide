import { Check } from "lucide-react";

export function SavedNotice({ show }: { show: boolean }) {
  return (
    <div role="status" className="empty:hidden">
      {show && (
        <p className="flex animate-pop items-center gap-3 rounded-2xl bg-success-soft px-4 py-3 font-semibold text-success">
          <span
            aria-hidden="true"
            className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-success text-surface"
          >
            <Check strokeWidth={3} className="size-5" />
          </span>
          Registro salvo
        </p>
      )}
    </div>
  );
}

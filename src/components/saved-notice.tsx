/** The check draws itself once, so the person notices that the record was saved. */
export function SavedMessage({ drawDelay = 200 }: { drawDelay?: number }) {
  return (
    <p className="flex items-center gap-3 rounded-xl bg-success-soft px-4 py-3 font-semibold text-success">
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6 shrink-0">
        <circle cx="12" cy="12" r="12" fill="var(--color-success)" />
        <path
          d="M7 12.5l3.5 3.5L17 9"
          pathLength="1"
          fill="none"
          stroke="var(--color-surface)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animate-draw [stroke-dasharray:1.1]"
          style={{ animationDelay: `${drawDelay}ms` }}
        />
      </svg>
      Registro salvo
    </p>
  );
}

export function SavedNotice({ show }: { show: boolean }) {
  return (
    <div role="status" className="empty:hidden">
      {show && <SavedMessage />}
    </div>
  );
}

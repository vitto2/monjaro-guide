"use client";

import type { ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { buttonClass } from "./button-link";

function ConfirmButton({ children }: { children: ReactNode }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className={buttonClass("danger")}>
      {children}
    </button>
  );
}

/** Opens a second step before something that cannot be undone. Works without a dialog. */
export function ConfirmAction({
  action,
  summary,
  confirmLabel,
  children,
}: {
  action: () => Promise<void>;
  summary: string;
  confirmLabel: string;
  children: ReactNode;
}) {
  return (
    <details className="group">
      <summary className="inline-flex min-h-11 cursor-pointer items-center font-semibold text-primary underline underline-offset-4">
        {summary}
      </summary>
      <form
        action={action}
        className="mt-3 flex flex-col items-start gap-3 group-open:animate-rise"
      >
        <p className="max-w-[60ch] text-pretty">{children}</p>
        <ConfirmButton>{confirmLabel}</ConfirmButton>
      </form>
    </details>
  );
}

"use client";

import { LoaderCircle } from "lucide-react";
import { useActionState, useEffect, useRef, type ReactNode } from "react";
import { buttonClass } from "@/components/button-link";
import { EMPTY_FORM, type FormState } from "@/lib/form-state";

export type FormAction = (previous: FormState, formData: FormData) => Promise<FormState>;

/**
 * Shared behavior of every form: the button waits while saving, what was typed is kept when
 * something is wrong, and the focus goes to the first field that needs attention.
 */
export function ActionForm({
  action,
  submitLabel,
  children,
}: {
  action: FormAction;
  submitLabel: string;
  children: (state: FormState) => ReactNode;
}) {
  const [state, formAction, pending] = useActionState(action, EMPTY_FORM);
  const form = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const field = form.current?.querySelector<HTMLElement>("[aria-invalid]");
    (field?.matches("fieldset") ? field.querySelector("input") : field)?.focus();
  }, [state.attempt]);

  return (
    // The server writes the messages, in Portuguese and next to each field.
    <form ref={form} action={formAction} noValidate className="flex flex-col gap-6">
      <div key={state.attempt} className="flex flex-col gap-6">
        {children(state)}
      </div>
      <button type="submit" disabled={pending} className={buttonClass("primary")}>
        {pending && (
          <LoaderCircle
            aria-hidden="true"
            className="size-5 shrink-0 animate-spin motion-reduce:hidden"
          />
        )}
        {pending ? "Salvando…" : submitLabel}
      </button>
    </form>
  );
}

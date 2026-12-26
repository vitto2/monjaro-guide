"use client";

import { CalendarClock, Syringe } from "lucide-react";
import { useRef, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { ActionForm, type FormAction } from "@/components/form/action-form";
import { ChoiceField, describe, Field, inputClass, TextField } from "@/components/form/field";
import { SitePicture } from "@/components/illustrations";
import { formatDate } from "@/lib/dates";
import { NOTES_MAX, SITES, type Site } from "@/lib/records";

/**
 * Shows the values that come filled in, and the fields only when someone wants to change them.
 * The fields are always in the form, so what is on the screen is what gets saved.
 */
function FilledIn({
  injectedAt,
  doseMg,
  startOpen,
  children,
}: {
  injectedAt: string;
  doseMg: string;
  startOpen: boolean;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(startOpen);
  const fields = useRef<HTMLDivElement>(null);
  const [date = "", time = ""] = injectedAt.split("T");

  return (
    <>
      {!open && (
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 card p-5">
          <dl className="flex flex-col gap-2">
            <div className="flex items-center gap-3">
              <dt>
                <CalendarClock
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="size-6 text-primary"
                />
                <span className="sr-only">Data e hora</span>
              </dt>
              <dd className="font-semibold">
                {formatDate(date)}, às {time}
              </dd>
            </div>
            <div className="flex items-center gap-3">
              <dt>
                <Syringe strokeWidth={1.75} aria-hidden="true" className="size-6 text-primary" />
                <span className="sr-only">Dose aplicada</span>
              </dt>
              <dd className="font-semibold">{doseMg} mg, a dose da receita</dd>
            </div>
          </dl>
          <button
            type="button"
            onClick={() => {
              flushSync(() => setOpen(true));
              fields.current?.querySelector("input")?.focus();
            }}
            className="inline-flex min-h-11 cursor-pointer items-center font-semibold text-primary underline underline-offset-4"
          >
            Mudar data, hora ou dose
          </button>
        </div>
      )}
      <div ref={fields} hidden={!open} className={startOpen ? undefined : "animate-rise"}>
        <div className="grid gap-6 sm:grid-cols-2">{children}</div>
      </div>
    </>
  );
}

/** Date, time and dose come filled in, so the usual record is: choose the site and save. */
export function InjectionForm({
  action,
  submitLabel,
  now,
  lastSite,
  siteHint,
  defaults,
}: {
  action: FormAction;
  submitLabel: string;
  now: string;
  lastSite?: Site;
  siteHint?: string;
  defaults: { injectedAt: string; doseMg: string; site?: Site; notes?: string };
}) {
  const options = SITES.map((site) => ({
    ...site,
    picture: <SitePicture site={site.value} className="h-32" />,
    note: site.value === lastSite ? "Local da última vez" : undefined,
  }));

  return (
    <ActionForm action={action} submitLabel={submitLabel}>
      {({ errors, values, attempt }) => (
        <>
          <ChoiceField
            name="site"
            label="Onde você aplicou?"
            hint={siteHint}
            options={options}
            error={errors.site}
            defaultValue={values.site ?? defaults.site}
          />
          <FilledIn
            {...defaults}
            // Open when correcting a record, and after an error: the message may be in here.
            startOpen={attempt > 0 || defaults.site !== undefined}
          >
            <TextField
              name="injectedAt"
              type="datetime-local"
              label="Data e hora"
              hint="No horário de Brasília."
              max={now}
              error={errors.injectedAt}
              defaultValue={values.injectedAt ?? defaults.injectedAt}
            />
            <TextField
              name="doseMg"
              label="Dose aplicada, em mg"
              inputMode="decimal"
              hint="Já vem com a dose da receita."
              error={errors.doseMg}
              defaultValue={values.doseMg ?? defaults.doseMg}
            />
          </FilledIn>
          <Field name="notes" label="Observações (opcional)" error={errors.notes}>
            <textarea
              id="notes"
              name="notes"
              rows={2}
              maxLength={NOTES_MAX}
              autoComplete="off"
              className={inputClass}
              defaultValue={values.notes ?? defaults.notes}
              {...describe("notes", errors.notes)}
            />
          </Field>
        </>
      )}
    </ActionForm>
  );
}

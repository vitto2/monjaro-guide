"use client";

import { CalendarClock, Syringe } from "lucide-react";
import { useRef, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { ActionForm, type FormAction } from "@/components/form/action-form";
import { describe, Field, inputClass, TextField } from "@/components/form/field";
import { SiteChooser } from "@/components/site-chooser";
import { formatDate } from "@/lib/dates";
import { NOTES_MAX, type Site } from "@/lib/records";

const linkClass =
  "inline-flex min-h-11 cursor-pointer items-center font-semibold text-primary underline underline-offset-4";

/**
 * Keeps fields out of sight until someone wants to change them. They are always in the form, so
 * what is on the screen is what gets saved.
 */
function OnRequest({
  label,
  summary,
  startOpen,
  children,
}: {
  label: string;
  summary?: ReactNode;
  startOpen: boolean;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(startOpen);
  const fields = useRef<HTMLDivElement>(null);
  return (
    <div>
      {!open && (
        <>
          {summary}
          <button
            type="button"
            onClick={() => {
              flushSync(() => setOpen(true));
              fields.current?.querySelector<HTMLElement>("input, textarea")?.focus();
            }}
            className={linkClass}
          >
            {label}
          </button>
        </>
      )}
      <div ref={fields} hidden={!open} className={`pb-5 ${startOpen ? "" : "animate-rise"}`}>
        {children}
      </div>
    </div>
  );
}

function Filled({ injectedAt, doseMg }: { injectedAt: string; doseMg: string }) {
  const [date = "", time = ""] = injectedAt.split("T");
  return (
    <dl className="mb-1 flex flex-col gap-2 font-display font-semibold">
      {[
        { icon: CalendarClock, term: "Data e hora", value: `${formatDate(date)}, às ${time}` },
        { icon: Syringe, term: "Dose aplicada", value: `${doseMg} mg, a dose da receita` },
      ].map(({ icon: Icon, term, value }) => (
        <div key={term} className="flex items-center gap-3">
          <dt>
            <Icon strokeWidth={1.75} aria-hidden="true" className="size-6 text-primary" />
            <span className="sr-only">{term}</span>
          </dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Date, time and dose come filled in, so the usual record is: choose the site and save. */
export function InjectionForm({
  title,
  action,
  submitLabel,
  now,
  lastSite,
  siteHint,
  defaults,
}: {
  title: string;
  action: FormAction;
  submitLabel: string;
  now: string;
  lastSite?: Site;
  siteHint?: string;
  defaults: { injectedAt: string; doseMg: string; site?: Site; notes?: string };
}) {
  return (
    <ActionForm action={action} submitLabel={submitLabel}>
      {({ errors, values, attempt }) => {
        const isEdit = defaults.site !== undefined;
        const notes = values.notes ?? defaults.notes;
        return (
          <>
            <div
              data-deep
              className="-mt-6 flex flex-col gap-2 band pt-1 pb-6 on-deep md:-mt-8 md:pt-3 md:pb-8"
            >
              <h1 className="font-display font-semibold text-deep-text">{title}</h1>
              <SiteChooser
                hint={siteHint}
                lastSite={lastSite}
                error={errors.site}
                defaultValue={values.site ?? defaults.site}
              />
            </div>
            <div className="flex flex-col">
              <OnRequest
                label="Mudar data, hora ou dose"
                summary={<Filled {...defaults} />}
                // Open when correcting a record, and after an error: the message may be in here.
                startOpen={attempt > 0 || isEdit}
              >
                <div className="grid gap-6 sm:grid-cols-2">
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
                </div>
              </OnRequest>
              <OnRequest
                label="Acrescentar observação"
                startOpen={isEdit || Boolean(notes) || Boolean(errors.notes)}
              >
                <Field name="notes" label="Observações (opcional)" error={errors.notes}>
                  <textarea
                    id="notes"
                    name="notes"
                    rows={2}
                    maxLength={NOTES_MAX}
                    autoComplete="off"
                    className={inputClass}
                    defaultValue={notes}
                    {...describe("notes", errors.notes)}
                  />
                </Field>
              </OnRequest>
            </div>
          </>
        );
      }}
    </ActionForm>
  );
}

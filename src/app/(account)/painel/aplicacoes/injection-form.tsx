"use client";

import { ActionForm, type FormAction } from "@/components/form/action-form";
import { ChoiceField, describe, Field, inputClass, TextField } from "@/components/form/field";
import { NOTES_MAX, SITES, type Site } from "@/lib/records";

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
    note: site.value === lastSite ? "Local da última vez" : undefined,
  }));

  return (
    <ActionForm action={action} submitLabel={submitLabel}>
      {({ errors, values }) => (
        <>
          <ChoiceField
            name="site"
            label="Onde você aplicou?"
            hint={siteHint}
            options={options}
            error={errors.site}
            defaultValue={values.site ?? defaults.site}
          />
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
          <Field name="notes" label="Observações (opcional)" error={errors.notes}>
            <textarea
              id="notes"
              name="notes"
              rows={3}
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

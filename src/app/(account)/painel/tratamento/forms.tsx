"use client";

import type { ReactNode } from "react";
import { ActionForm } from "@/components/form/action-form";
import { ChoiceField, TextField } from "@/components/form/field";
import type { FormState } from "@/lib/form-state";
import { PenPicture, VialPicture } from "@/components/illustrations";
import { PRESENTATIONS, type Presentation } from "@/lib/records";
import { addDose, editTreatment, startTreatment } from "./actions";

const DOSE_HINT = "Copie da sua receita, em mg. O app não sugere nem confere a dose.";

const PICTURES: Record<Presentation, ReactNode> = {
  pen: (
    <span className="flex h-20 items-center">
      <PenPicture className="w-28 max-w-full" />
    </span>
  ),
  vial: <VialPicture className="h-20" />,
};
const OPTIONS = PRESENTATIONS.map((option) => ({ ...option, picture: PICTURES[option.value] }));

type Defaults = { presentation?: Presentation; startedOn?: string };

function TreatmentFields({
  state: { errors, values },
  today,
  defaults = {},
}: {
  state: FormState;
  today: string;
  defaults?: Defaults;
}) {
  return (
    <>
      <ChoiceField
        name="presentation"
        label="Como é o seu medicamento?"
        options={OPTIONS}
        error={errors.presentation}
        defaultValue={values.presentation ?? defaults.presentation}
      />
      <TextField
        name="startedOn"
        type="date"
        label="Quando o tratamento começou"
        hint="O dia da primeira aplicação."
        max={today}
        error={errors.startedOn}
        defaultValue={values.startedOn ?? defaults.startedOn}
      />
    </>
  );
}

function DoseFields({
  state: { errors, values },
  today,
  dateLabel,
}: {
  state: FormState;
  today: string;
  dateLabel: string;
}) {
  return (
    <>
      <TextField
        name="doseMg"
        label="Dose da receita, em mg"
        inputMode="decimal"
        hint={DOSE_HINT}
        error={errors.doseMg}
        defaultValue={values.doseMg}
      />
      <TextField
        name="doseStartedOn"
        type="date"
        label={dateLabel}
        max={today}
        error={errors.doseStartedOn}
        defaultValue={values.doseStartedOn}
      />
    </>
  );
}

export function NewTreatmentForm({ today }: { today: string }) {
  return (
    <ActionForm action={startTreatment} submitLabel="Salvar tratamento">
      {(state) => (
        <>
          <TreatmentFields state={state} today={today} />
          <DoseFields state={state} today={today} dateLabel="Desde quando você usa essa dose" />
        </>
      )}
    </ActionForm>
  );
}

export function EditTreatmentForm({ today, ...defaults }: { today: string } & Required<Defaults>) {
  return (
    <ActionForm action={editTreatment} submitLabel="Salvar correção">
      {(state) => <TreatmentFields state={state} today={today} defaults={defaults} />}
    </ActionForm>
  );
}

export function DoseForm({ today }: { today: string }) {
  return (
    <ActionForm action={addDose} submitLabel="Salvar dose">
      {(state) => <DoseFields state={state} today={today} dateLabel="Primeiro dia com essa dose" />}
    </ActionForm>
  );
}

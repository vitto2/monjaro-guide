"use server";

import { auth } from "@clerk/nextjs/server";
import { notFound, redirect } from "next/navigation";
import { ROUTES } from "@/config/app";
import { formatDate } from "@/lib/dates";
import { formError, parseForm, type FormState } from "@/lib/form-state";
import {
  doseSchema,
  newTreatmentSchema,
  recordIdSchema,
  TOO_MANY,
  treatmentSchema,
} from "@/lib/records";
import { withHealthConsent, withTreatment } from "@/server/auth/health-access";
import { hasReachedLimit } from "@/server/records/limits";
import { createTreatment, deleteDose, saveDose, updateTreatment } from "@/server/records/treatment";
import { reportSecurityEvent } from "@/server/security-log";

const SAVED = `${ROUTES.treatment}?salvo=1`;

export async function startTreatment(_previous: FormState, formData: FormData): Promise<FormState> {
  await auth.protect();
  const { data, error } = parseForm(newTreatmentSchema, formData);
  if (error) return error;
  await withHealthConsent((tx, userId) => createTreatment(tx, userId, data));
  redirect(ROUTES.dashboard);
}

export async function editTreatment(_previous: FormState, formData: FormData): Promise<FormState> {
  await auth.protect();
  const { data, error } = parseForm(treatmentSchema, formData);
  if (error) return error;
  const conflict = await withTreatment((tx, userId, treatment) =>
    updateTreatment(tx, userId, treatment, data),
  );
  if (conflict) {
    const startedOn = `Já existe um registro em ${formatDate(conflict.firstRecord)}. Escolha essa data ou uma anterior.`;
    return formError(formData, { startedOn });
  }
  redirect(SAVED);
}

export async function addDose(_previous: FormState, formData: FormData): Promise<FormState> {
  await auth.protect();
  const { data, error } = parseForm(doseSchema, formData);
  if (error) return error;
  const doseStartedOn = await withTreatment(async (tx, userId, treatment) => {
    if (data.doseStartedOn < treatment.startedOn)
      return `O tratamento começou em ${formatDate(treatment.startedOn)}. Escolha essa data ou uma posterior.`;
    if (await hasReachedLimit(tx, userId, "doses")) return TOO_MANY;
    await saveDose(tx, userId, treatment.id, data);
    return null;
  });
  if (doseStartedOn) return formError(formData, { doseStartedOn });
  redirect(SAVED);
}

export async function removeDose(id: string) {
  await auth.protect();
  const { data: doseId } = recordIdSchema.safeParse(id);
  const known =
    doseId !== undefined &&
    (await withHealthConsent((tx, userId) => deleteDose(tx, userId, doseId)));
  if (!known) {
    reportSecurityEvent("unknown_record_refused");
    notFound();
  }
  redirect(ROUTES.treatment);
}

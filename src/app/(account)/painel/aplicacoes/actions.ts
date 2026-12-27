"use server";

import { auth } from "@clerk/nextjs/server";
import { notFound, redirect } from "next/navigation";
import { ROUTES } from "@/config/app";
import { formatDate, toLocalDate } from "@/lib/dates";
import { formError, parseForm, type FormState } from "@/lib/form-state";
import { injectionSchema, recordIdSchema, TOO_MANY, type InjectionInput } from "@/lib/records";
import { withHealthConsent, withTreatment } from "@/server/auth/health-access";
import { createInjection, deleteInjection, updateInjection } from "@/server/records/injections";
import { hasReachedLimit } from "@/server/records/limits";
import type { Treatment } from "@/server/records/treatment";
import { reportSecurityEvent } from "@/server/security-log";

const DUPLICATE = "Já existe uma aplicação nesse mesmo horário.";

const beforeStart = (input: InjectionInput, { startedOn }: Treatment) =>
  toLocalDate(input.injectedAt) < startedOn
    ? `O tratamento começou em ${formatDate(startedOn)}. Escolha essa data ou uma posterior.`
    : null;

/** The answer is the same for a record of someone else and for one that does not exist. */
function refuseUnknownRecord(): never {
  reportSecurityEvent("unknown_record_refused");
  notFound();
}

export async function addInjection(_previous: FormState, formData: FormData): Promise<FormState> {
  await auth.protect();
  const { data, error } = parseForm(injectionSchema, formData);
  if (error) return error;
  const injectedAt = await withTreatment(async (tx, userId, treatment) => {
    const problem = beforeStart(data, treatment);
    if (problem) return problem;
    if (await hasReachedLimit(tx, userId, "injections")) return TOO_MANY;
    return (await createInjection(tx, userId, treatment.id, data)) ? null : DUPLICATE;
  });
  if (injectedAt) return formError(formData, { injectedAt });
  redirect(`${ROUTES.dashboard}?salvo=1`);
}

export async function editInjection(
  id: string,
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  await auth.protect();
  const injectionId = recordIdSchema.safeParse(id).data ?? refuseUnknownRecord();
  const { data, error } = parseForm(injectionSchema, formData);
  if (error) return error;
  let missing = false;
  const injectedAt = await withTreatment(async (tx, userId, treatment) => {
    const problem = beforeStart(data, treatment);
    if (problem) return problem;
    const result = await updateInjection(tx, userId, injectionId, data);
    missing = result === "missing";
    return result === "duplicate" ? DUPLICATE : null;
  });
  if (missing) refuseUnknownRecord();
  if (injectedAt) return formError(formData, { injectedAt });
  redirect(`${ROUTES.injections}?salvo=1`);
}

export async function removeInjection(id: string) {
  await auth.protect();
  const injectionId = recordIdSchema.safeParse(id).data ?? refuseUnknownRecord();
  const deleted = await withHealthConsent((tx, userId) => deleteInjection(tx, userId, injectionId));
  if (!deleted) refuseUnknownRecord();
  redirect(ROUTES.injections);
}

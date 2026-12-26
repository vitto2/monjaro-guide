"use server";

import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { ROUTES } from "@/config/app";
import { formError, parseForm, type FormState } from "@/lib/form-state";
import { onboardingSchema, TOO_MANY } from "@/lib/records";
import { withCurrentUser } from "@/server/auth/current-user";
import { grantConsent } from "@/server/records/consent";
import { hasReachedLimit } from "@/server/records/limits";

export async function start(_previous: FormState, formData: FormData): Promise<FormState> {
  await auth.protect();
  const { data, error } = parseForm(onboardingSchema, formData);
  if (error) return error;
  const consent = await withCurrentUser(async (tx, userId) => {
    if (await hasReachedLimit(tx, userId, "consents")) return TOO_MANY;
    await grantConsent(tx, userId, { edMode: data.edMode === "on" });
    return null;
  });
  if (consent) return formError(formData, { consent });
  redirect(ROUTES.dashboard);
}

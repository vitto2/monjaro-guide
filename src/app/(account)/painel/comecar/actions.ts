"use server";

import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { ROUTES } from "@/config/app";
import { parseForm, type FormState } from "@/lib/form-state";
import { onboardingSchema } from "@/lib/records";
import { withCurrentUser } from "@/server/auth/current-user";
import { grantConsent } from "@/server/records/consent";

export async function start(_previous: FormState, formData: FormData): Promise<FormState> {
  await auth.protect();
  const { data, error } = parseForm(onboardingSchema, formData);
  if (error) return error;
  await withCurrentUser((tx, userId) => grantConsent(tx, userId, { edMode: data.edMode === "on" }));
  redirect(ROUTES.dashboard);
}

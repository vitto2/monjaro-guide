"use server";

import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { ROUTES } from "@/config/app";
import { withCurrentUser } from "@/server/auth/current-user";
import { withHealthConsent } from "@/server/auth/health-access";
import { revokeConsent, setEdMode } from "@/server/records/consent";

export async function switchEdMode(enabled: boolean) {
  await auth.protect();
  await withHealthConsent((tx, userId) => setEdMode(tx, userId, enabled === true));
  redirect(ROUTES.account);
}

export async function withdrawConsent() {
  await auth.protect();
  await withCurrentUser(revokeConsent);
  redirect(ROUTES.onboarding);
}

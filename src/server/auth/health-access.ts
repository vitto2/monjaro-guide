import "server-only";
import { redirect } from "next/navigation";
import { ROUTES } from "@/config/app";
import type { Database } from "../db/users";
import { getActiveConsent } from "../records/consent";
import { getTreatment, type Treatment } from "../records/treatment";
import { withCurrentUser } from "./current-user";

/**
 * The only way to read or write health data. The consent is checked in the same transaction
 * as the query, so nothing is saved or shown without it.
 */
export function withHealthConsent<T>(run: (tx: Database, userId: string) => Promise<T>) {
  return withCurrentUser(async (tx, userId) => {
    if (!(await getActiveConsent(tx, userId))) redirect(ROUTES.onboarding);
    return run(tx, userId);
  });
}

/** Same, for what only makes sense after the person has informed the treatment. */
export function withTreatment<T>(
  run: (tx: Database, userId: string, treatment: Treatment) => Promise<T>,
) {
  return withHealthConsent(async (tx, userId) => {
    const treatment = await getTreatment(tx, userId);
    if (!treatment) redirect(ROUTES.treatment);
    return run(tx, userId, treatment);
  });
}

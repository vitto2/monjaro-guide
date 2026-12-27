import "server-only";
import { notFound } from "next/navigation";
import { recordActivity } from "../records/activity";
import { withCurrentUser } from "./current-user";

/** The answer is the same for a record of someone else and for one that does not exist. */
export async function refuseUnknownRecord(): Promise<never> {
  await withCurrentUser((tx, userId) => recordActivity(tx, userId, "unknown_record_refused"));
  notFound();
}

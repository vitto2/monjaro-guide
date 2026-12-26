import "server-only";
import { auth } from "@clerk/nextjs/server";
import { cache } from "react";
import { asUser } from "../db/as-user";
import { getDb } from "../db/client";
import { withSafeErrors } from "../db/safe-error";
import { ensureUser, type Database } from "../db/users";

/**
 * The only way to learn whose data is being read. The id comes from the verified session;
 * no caller can pass one in. Signed-out visitors are sent to the sign-in page.
 */
export const requireCurrentUser = cache(async () => {
  const { userId } = await auth.protect();
  return withSafeErrors(() => ensureUser(getDb(), userId));
});

/**
 * The way to read or write personal records: the database itself refuses other people's rows.
 * Queries still filter by user; this is the safety net for the day one of them forgets.
 */
export async function withCurrentUser<T>(run: (tx: Database, userId: string) => Promise<T>) {
  const user = await requireCurrentUser();
  return asUser(getDb(), user.id, (tx) => run(tx, user.id));
}

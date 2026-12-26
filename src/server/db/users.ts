import { eq } from "drizzle-orm";
import type { PgDatabase, PgQueryResultHKT } from "drizzle-orm/pg-core";
import * as schema from "./schema";

/** Accepts the real connection, a transaction or the in-memory database used in tests. */
export type Database = PgDatabase<PgQueryResultHKT, typeof schema>;

/** Finds the account that belongs to a Clerk session, creating it on the first visit. */
export async function ensureUser(db: Database, clerkUserId: string) {
  const find = () =>
    db
      .select({ id: schema.users.id })
      .from(schema.users)
      .where(eq(schema.users.clerkUserId, clerkUserId));

  const [existing] = await find();
  if (existing) return existing;
  // Two first visits at the same time: one creates the row and the other finds it.
  await db.insert(schema.users).values({ clerkUserId }).onConflictDoNothing();
  const [created] = await find();
  if (!created) throw new Error("Account could not be loaded.");
  return created;
}

/** Removes the account; the database cascades to every other table. */
export async function deleteUser(db: Database, userId: string) {
  await db.delete(schema.users).where(eq(schema.users.id, userId));
}

/** Same, when the sign-in was closed in Clerk. Does nothing if the account is already gone. */
export async function deleteUserBySignIn(db: Database, clerkUserId: string) {
  await db.delete(schema.users).where(eq(schema.users.clerkUserId, clerkUserId));
}

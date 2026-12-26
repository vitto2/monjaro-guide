import { eq } from "drizzle-orm";
import type { PgDatabase, PgQueryResultHKT } from "drizzle-orm/pg-core";
import * as schema from "./schema";

/** Accepts the real connection, a transaction or the in-memory database used in tests. */
export type Database = PgDatabase<PgQueryResultHKT, typeof schema>;

/** Finds the account that belongs to a Clerk session, creating it on the first visit. */
export async function ensureUser(db: Database, clerkUserId: string) {
  await db.insert(schema.users).values({ clerkUserId }).onConflictDoNothing();
  const [user] = await db
    .select({ id: schema.users.id })
    .from(schema.users)
    .where(eq(schema.users.clerkUserId, clerkUserId));
  if (!user) throw new Error("Account could not be loaded.");
  return user;
}

/** Removes the account; the database cascades to every other table. */
export async function deleteUser(db: Database, userId: string) {
  await db.delete(schema.users).where(eq(schema.users.id, userId));
}

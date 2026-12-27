import { and, eq, gte } from "drizzle-orm";
import { consents, injections, treatmentDoses } from "../db/schema";
import type { Database } from "../db/users";
import { recordActivity } from "./activity";

/** Enough to type years of history in one sitting, and far below what a script would send. */
export const HOURLY_LIMIT = 120;
const HOUR_MS = 60 * 60 * 1000;

const CREATED = {
  injections: { table: injections, at: injections.createdAt },
  doses: { table: treatmentDoses, at: treatmentDoses.createdAt },
  consents: { table: consents, at: consents.grantedAt },
} as const;

/**
 * Stops one account from filling the database. Requests sent at the same instant can pass by a
 * few. It does not replace the limit per address, which belongs to the hosting.
 */
export async function hasReachedLimit(db: Database, userId: string, kind: keyof typeof CREATED) {
  const { table, at } = CREATED[kind];
  const lastHour = new Date(Date.now() - HOUR_MS);
  const count = await db.$count(table, and(eq(table.userId, userId), gte(at, lastHour)));
  if (count < HOURLY_LIMIT) return false;
  await recordActivity(db, userId, "hourly_limit_reached");
  return true;
}

import { and, desc, eq, ne } from "drizzle-orm";
import type { InjectionInput } from "@/lib/records";
import { injections } from "../db/schema";
import type { Database } from "../db/users";

const columns = {
  id: injections.id,
  injectedAt: injections.injectedAt,
  doseMg: injections.doseMg,
  site: injections.site,
  notes: injections.notes,
};

const own = (userId: string, id: string) =>
  and(eq(injections.id, id), eq(injections.userId, userId));

export const listInjections = (db: Database, userId: string) =>
  db
    .select(columns)
    .from(injections)
    .where(eq(injections.userId, userId))
    .orderBy(desc(injections.injectedAt));

export async function getLastInjection(db: Database, userId: string) {
  const [last] = await db
    .select(columns)
    .from(injections)
    .where(eq(injections.userId, userId))
    .orderBy(desc(injections.injectedAt))
    .limit(1);
  return last ?? null;
}

export async function getInjection(db: Database, userId: string, id: string) {
  const [injection] = await db.select(columns).from(injections).where(own(userId, id));
  return injection ?? null;
}

/** False when there already is an injection at that same minute. */
export async function createInjection(
  db: Database,
  userId: string,
  treatmentId: string,
  input: InjectionInput,
) {
  const created = await db
    .insert(injections)
    .values({ userId, treatmentId, ...input })
    .onConflictDoNothing()
    .returning({ id: injections.id });
  return created.length > 0;
}

export async function updateInjection(
  db: Database,
  userId: string,
  id: string,
  input: InjectionInput,
): Promise<"saved" | "duplicate" | "missing"> {
  const [sameTime] = await db
    .select({ id: injections.id })
    .from(injections)
    .where(
      and(
        eq(injections.userId, userId),
        eq(injections.injectedAt, input.injectedAt),
        ne(injections.id, id),
      ),
    );
  if (sameTime) return "duplicate";
  const updated = await db
    .update(injections)
    .set(input)
    .where(own(userId, id))
    .returning({ id: injections.id });
  return updated.length > 0 ? "saved" : "missing";
}

/** False when there is no such injection for this person. */
export async function deleteInjection(db: Database, userId: string, id: string) {
  const deleted = await db
    .delete(injections)
    .where(own(userId, id))
    .returning({ id: injections.id });
  return deleted.length > 0;
}

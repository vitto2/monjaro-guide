import { and, desc, eq, isNull, ne, sql } from "drizzle-orm";
import { HEALTH_CONSENT } from "@/content/legal/consent";
import { consents, userPreferences, users } from "../db/schema";
import type { Database } from "../db/users";

const active = (userId: string) =>
  and(eq(consents.userId, userId), eq(consents.purpose, "health_data"), isNull(consents.revokedAt));

/** Null when there is none, when it was withdrawn or when the text has changed since. */
export async function getActiveConsent(db: Database, userId: string) {
  const [consent] = await db
    .select({ version: consents.textVersion, grantedAt: consents.grantedAt })
    .from(consents)
    .where(and(active(userId), eq(consents.textVersion, HEALTH_CONSENT.version)));
  return consent ?? null;
}

/** For someone without an active consent: whether it is the first time, and why it ended if not. */
export async function getPastConsent(db: Database, userId: string) {
  const [last] = await db
    .select({ revokedAt: consents.revokedAt })
    .from(consents)
    .where(eq(consents.userId, userId))
    .orderBy(desc(consents.grantedAt))
    .limit(1);
  if (!last) return "none";
  return last.revokedAt ? "withdrawn" : "outdated";
}

export async function grantConsent(db: Database, userId: string, { edMode }: { edMode: boolean }) {
  await db
    .update(users)
    .set({ adultConfirmedAt: sql`now()` })
    .where(and(eq(users.id, userId), isNull(users.adultConfirmedAt)));
  // A consent given to an older text ends when the new one is accepted.
  await db
    .update(consents)
    .set({ revokedAt: sql`now()` })
    .where(and(active(userId), ne(consents.textVersion, HEALTH_CONSENT.version)));
  await db
    .insert(consents)
    .values({ userId, purpose: "health_data", textVersion: HEALTH_CONSENT.version })
    .onConflictDoNothing();
  await setEdMode(db, userId, edMode);
}

export async function revokeConsent(db: Database, userId: string) {
  await db
    .update(consents)
    .set({ revokedAt: sql`now()` })
    .where(active(userId));
}

export async function getEdMode(db: Database, userId: string) {
  const [preferences] = await db
    .select({ edMode: userPreferences.edMode })
    .from(userPreferences)
    .where(eq(userPreferences.userId, userId));
  return preferences?.edMode ?? false;
}

export async function setEdMode(db: Database, userId: string, edMode: boolean) {
  await db
    .insert(userPreferences)
    .values({ userId, edMode })
    .onConflictDoUpdate({
      target: userPreferences.userId,
      set: { edMode, updatedAt: sql`now()` },
    });
}

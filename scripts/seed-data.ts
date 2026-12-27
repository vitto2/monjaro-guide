import * as schema from "../src/server/db/schema";
import { deleteUser, ensureUser, type Database } from "../src/server/db/users";

/** Not a valid Clerk id, so nobody can ever sign in as the example person. */
export const FICTIONAL_CLERK_ID = "seed_fictional_person";

/** Invented person and values, only to exercise the tables. Running it twice gives the same result. */
export async function seedFictionalPerson(db: Database) {
  const previous = await ensureUser(db, FICTIONAL_CLERK_ID);
  await deleteUser(db, previous.id);
  const { id: userId } = await ensureUser(db, FICTIONAL_CLERK_ID);

  await db.insert(schema.userPreferences).values({ userId });
  await db
    .insert(schema.consents)
    .values({ userId, purpose: "health_data", textVersion: "fictional-0" });
  await db.insert(schema.accountActivity).values({ userId, event: "data_exported" });
  await db.insert(schema.edScreenings).values({
    userId,
    instrument: "fictional",
    instrumentVersion: "0",
    outcome: "declined",
  });

  const [treatment] = await db
    .insert(schema.treatments)
    .values({ userId, medication: "tirzepatide", presentation: "pen", startedOn: "2026-01-01" })
    .returning({ id: schema.treatments.id });
  if (!treatment) throw new Error("Treatment was not created.");

  await db
    .insert(schema.treatmentDoses)
    .values({ userId, treatmentId: treatment.id, doseMg: 2.5, startedOn: "2026-01-01" });
  await db.insert(schema.injections).values([
    {
      userId,
      treatmentId: treatment.id,
      injectedAt: new Date("2026-01-01T09:00:00-03:00"),
      doseMg: 2.5,
      site: "abdomen",
      notes: "Registro fictício",
    },
    {
      userId,
      treatmentId: treatment.id,
      injectedAt: new Date("2026-01-08T09:00:00-03:00"),
      doseMg: 2.5,
      site: "thigh",
    },
  ]);
  await db.insert(schema.symptomEntries).values({
    userId,
    symptom: "nausea",
    intensity: "mild",
    occurredAt: new Date("2026-01-02T12:00:00-03:00"),
    triageOutcome: "contact_prescriber",
    triageRulesVersion: "fictional-0",
  });
  await db
    .insert(schema.dailyCheckins)
    .values({ userId, localDate: "2026-01-02", hunger: 4, craving: 3 });
  await db.insert(schema.proteinEntries).values({ userId, localDate: "2026-01-02", grams: 20 });

  return userId;
}

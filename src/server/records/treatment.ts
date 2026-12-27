import { and, asc, desc, eq, isNull, min } from "drizzle-orm";
import { toLocalDate } from "@/lib/dates";
import type { DoseInput, NewTreatmentInput, TreatmentInput } from "@/lib/records";
import { injections, treatmentDoses, treatments } from "../db/schema";
import type { Database } from "../db/users";

export type Treatment = NonNullable<Awaited<ReturnType<typeof getTreatment>>>;

/** The current treatment, with its doses from newest to oldest. There is always at least one. */
export async function getTreatment(db: Database, userId: string) {
  const [treatment] = await db
    .select({
      id: treatments.id,
      presentation: treatments.presentation,
      startedOn: treatments.startedOn,
    })
    .from(treatments)
    .where(and(eq(treatments.userId, userId), isNull(treatments.endedOn)));
  if (!treatment) return null;

  const doses = await db
    .select({
      id: treatmentDoses.id,
      doseMg: treatmentDoses.doseMg,
      startedOn: treatmentDoses.startedOn,
    })
    .from(treatmentDoses)
    .where(and(eq(treatmentDoses.userId, userId), eq(treatmentDoses.treatmentId, treatment.id)))
    .orderBy(desc(treatmentDoses.startedOn));
  const [currentDose] = doses;
  return currentDose ? { ...treatment, doses, currentDose } : null;
}

export async function createTreatment(db: Database, userId: string, input: NewTreatmentInput) {
  const [created] = await db
    .insert(treatments)
    .values({
      userId,
      medication: "tirzepatide",
      presentation: input.presentation,
      startedOn: input.startedOn,
    })
    .onConflictDoNothing()
    .returning({ id: treatments.id });
  // Nothing comes back when there already is a treatment, as after a double tap.
  if (created) await saveDose(db, userId, created.id, input);
}

/** Returns the date of the first record that would end up before the start, if there is one. */
export async function updateTreatment(
  db: Database,
  userId: string,
  treatment: Treatment,
  input: TreatmentInput,
): Promise<{ firstRecord: string } | null> {
  const [onlyDose, ...others] = treatment.doses;
  // The usual case of a mistyped start: the only dose began on that same day and moves with it.
  const movesDose = others.length === 0 && onlyDose?.startedOn === treatment.startedOn;

  const [first] = await db
    .select({ at: min(injections.injectedAt) })
    .from(injections)
    .where(and(eq(injections.userId, userId), eq(injections.treatmentId, treatment.id)));
  const firstDates = [
    ...(first?.at ? [toLocalDate(first.at)] : []),
    ...(movesDose ? [] : treatment.doses.map((dose) => dose.startedOn)),
  ].sort();
  if (firstDates[0] && firstDates[0] < input.startedOn) return { firstRecord: firstDates[0] };

  await db
    .update(treatments)
    .set({ presentation: input.presentation, startedOn: input.startedOn })
    .where(and(eq(treatments.id, treatment.id), eq(treatments.userId, userId)));
  if (movesDose && onlyDose) {
    await db
      .update(treatmentDoses)
      .set({ startedOn: input.startedOn })
      .where(and(eq(treatmentDoses.id, onlyDose.id), eq(treatmentDoses.userId, userId)));
  }
  return null;
}

/** Informing a dose for a day that already has one corrects it. */
export async function saveDose(
  db: Database,
  userId: string,
  treatmentId: string,
  { doseMg, doseStartedOn }: DoseInput,
) {
  await db
    .insert(treatmentDoses)
    .values({ userId, treatmentId, doseMg, startedOn: doseStartedOn })
    .onConflictDoUpdate({
      target: [treatmentDoses.treatmentId, treatmentDoses.startedOn],
      set: { doseMg },
    });
}

/** The last dose left stays: a treatment always has one. False when the dose is not this person's. */
export async function deleteDose(db: Database, userId: string, doseId: string) {
  const doses = await db
    .select({ id: treatmentDoses.id })
    .from(treatmentDoses)
    .where(eq(treatmentDoses.userId, userId))
    .orderBy(asc(treatmentDoses.startedOn))
    .for("update");
  if (!doses.some((dose) => dose.id === doseId)) return false;
  if (doses.length < 2) return true;
  await db
    .delete(treatmentDoses)
    .where(and(eq(treatmentDoses.id, doseId), eq(treatmentDoses.userId, userId)));
  return true;
}

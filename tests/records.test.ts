import { eq } from "drizzle-orm";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { asUser } from "@/server/db/as-user";
import * as schema from "@/server/db/schema";
import { ensureUser, type Database } from "@/server/db/users";
import {
  getActiveConsent,
  getEdMode,
  grantConsent,
  revokeConsent,
  getPastConsent,
} from "@/server/records/consent";
import {
  createInjection,
  deleteInjection,
  getInjection,
  getLastInjection,
  listInjections,
  updateInjection,
} from "@/server/records/injections";
import {
  createTreatment,
  deleteDose,
  getTreatment,
  saveDose,
  updateTreatment,
} from "@/server/records/treatment";
import { createTestDb } from "./helpers/db";

let test: Awaited<ReturnType<typeof createTestDb>>;
let me: string;
let other: string;
beforeAll(async () => {
  test = await createTestDb();
});
afterAll(() => test.close());
beforeEach(async () => {
  me = (await ensureUser(test.db, crypto.randomUUID())).id;
  other = (await ensureUser(test.db, crypto.randomUUID())).id;
});

/** Runs with the restricted role, as the app does. */
const as = <T>(userId: string, run: (tx: Database, userId: string) => Promise<T>) =>
  asUser(test.db, userId, (tx) => run(tx, userId));

const NEW = {
  presentation: "pen",
  startedOn: "2026-01-01",
  doseMg: 2.5,
  doseStartedOn: "2026-01-01",
} as const;
const injection = (day: string) => ({
  injectedAt: new Date(`${day}T12:00:00Z`),
  doseMg: 2.5,
  site: "thigh" as const,
  notes: null,
});
const treatmentOf = async (userId: string) => {
  const treatment = await as(userId, getTreatment);
  if (!treatment) throw new Error("No treatment");
  return treatment;
};

describe("consent", () => {
  const grant = (edMode = false) => as(me, (tx, id) => grantConsent(tx, id, { edMode }));

  it("is recorded once, with version and adult confirmation", async () => {
    await grant(true);
    await grant(true);
    expect(await as(me, getActiveConsent)).not.toBeNull();
    expect(await as(me, getEdMode)).toBe(true);
    expect(await test.db.$count(schema.consents, eq(schema.consents.userId, me))).toBe(1);
    const [user] = await test.db.select().from(schema.users).where(eq(schema.users.id, me));
    expect(user?.adultConfirmedAt).toBeInstanceOf(Date);
  });

  it("keeps the history when withdrawn and given again", async () => {
    expect(await as(me, getPastConsent)).toBe("none");
    await grant();
    await as(me, revokeConsent);
    expect(await as(me, getActiveConsent)).toBeNull();
    expect(await as(me, getPastConsent)).toBe("withdrawn");
    await grant();
    expect(await as(me, getActiveConsent)).not.toBeNull();
    expect(await test.db.$count(schema.consents, eq(schema.consents.userId, me))).toBe(2);
  });

  it("replaces a consent given to an older text", async () => {
    await test.db
      .insert(schema.consents)
      .values({ userId: me, purpose: "health_data", textVersion: "old" });
    expect(await as(me, getActiveConsent)).toBeNull();
    expect(await as(me, getPastConsent)).toBe("outdated");
    await grant();
    expect(await as(me, getActiveConsent)).not.toBeNull();
  });
});

describe("treatment", () => {
  beforeEach(() => as(me, (tx, id) => createTreatment(tx, id, NEW)));

  it("is created once, even after a double tap", async () => {
    await as(me, (tx, id) => createTreatment(tx, id, { ...NEW, doseMg: 15 }));
    const { doses, currentDose } = await treatmentOf(me);
    expect(doses).toHaveLength(1);
    expect(currentDose.doseMg).toBe(2.5);
    expect(await as(other, getTreatment)).toBeNull();
  });

  it("uses the newest dose and corrects one informed for the same day", async () => {
    const { id } = await treatmentOf(me);
    const save = (doseMg: number, doseStartedOn: string) =>
      as(me, (tx, userId) => saveDose(tx, userId, id, { doseMg, doseStartedOn }));
    await save(7.5, "2026-02-01");
    await save(5, "2026-02-01");
    const { doses, currentDose } = await treatmentOf(me);
    expect(doses.map((dose) => dose.doseMg)).toEqual([5, 2.5]);
    expect(currentDose.startedOn).toBe("2026-02-01");
  });

  it("always keeps one dose, and ignores someone else's request", async () => {
    const treatment = await treatmentOf(me);
    await as(me, (tx, id) => deleteDose(tx, id, treatment.currentDose.id));
    expect((await treatmentOf(me)).doses).toHaveLength(1);

    await as(me, (tx, id) =>
      saveDose(tx, id, treatment.id, { doseMg: 5, doseStartedOn: "2026-02-01" }),
    );
    await as(other, (tx, id) => createTreatment(tx, id, NEW));
    const others = await treatmentOf(other);
    await as(other, (tx, id) =>
      saveDose(tx, id, others.id, { doseMg: 5, doseStartedOn: "2026-02-01" }),
    );
    expect(await as(other, (tx, id) => deleteDose(tx, id, treatment.currentDose.id))).toBe(false);
    expect((await treatmentOf(me)).doses).toHaveLength(2);

    await as(me, (tx, id) => deleteDose(tx, id, treatment.currentDose.id));
    expect((await treatmentOf(me)).currentDose.doseMg).toBe(5);
  });

  it("moves the only dose together with a corrected start", async () => {
    const treatment = await treatmentOf(me);
    const change = { presentation: "vial", startedOn: "2026-01-10" } as const;
    expect(await as(me, (tx, id) => updateTreatment(tx, id, treatment, change))).toBeNull();
    expect(await treatmentOf(me)).toMatchObject({
      ...change,
      currentDose: { startedOn: "2026-01-10" },
    });
  });

  it("does not start after a record that already exists", async () => {
    const treatment = await treatmentOf(me);
    await as(me, (tx, id) => createInjection(tx, id, treatment.id, injection("2026-01-05")));
    const result = await as(me, (tx, id) =>
      updateTreatment(tx, id, treatment, { presentation: "pen", startedOn: "2026-01-06" }),
    );
    expect(result).toEqual({ firstRecord: "2026-01-05" });
    expect((await treatmentOf(me)).startedOn).toBe("2026-01-01");
  });
});

describe("injections", () => {
  let treatmentId: string;
  const add = (day: string) =>
    as(me, (tx, id) => createInjection(tx, id, treatmentId, injection(day)));
  beforeEach(async () => {
    await as(me, (tx, id) => createTreatment(tx, id, NEW));
    treatmentId = (await treatmentOf(me)).id;
    await add("2026-01-01");
    await add("2026-01-15");
    await add("2026-01-08");
  });

  it("lists from newest to oldest", async () => {
    const list = await as(me, listInjections);
    expect(list.map((item) => item.injectedAt.getUTCDate())).toEqual([15, 8, 1]);
    expect((await as(me, getLastInjection))?.id).toBe(list[0]?.id);
  });

  it("does not record the same moment twice, on creation or correction", async () => {
    expect(await add("2026-01-15")).toBe(false);
    const [newest, previous] = await as(me, listInjections);
    const move = (id: string, day: string) =>
      as(me, (tx, userId) => updateInjection(tx, userId, id, injection(day)));
    expect(await move(newest!.id, "2026-01-08")).toBe("duplicate");
    expect(await move(previous!.id, "2026-01-09")).toBe("saved");
    expect(await as(me, listInjections)).toHaveLength(3);
  });

  it("cannot be read, changed or deleted by someone else", async () => {
    const { id } = (await as(me, getLastInjection))!;
    expect(await as(other, (tx, userId) => getInjection(tx, userId, id))).toBeNull();
    const change = { ...injection("2026-01-20"), doseMg: 9 };
    expect(await as(other, (tx, userId) => updateInjection(tx, userId, id, change))).toBe(
      "missing",
    );
    expect(await as(other, (tx, userId) => deleteInjection(tx, userId, id))).toBe(false);
    // The filter in the query must hold by itself, without the database protection.
    expect(await getInjection(test.db, other, id)).toBeNull();
    expect(await updateInjection(test.db, other, id, change)).toBe("missing");
    expect(await deleteInjection(test.db, other, id)).toBe(false);
    expect(await as(me, (tx, userId) => getInjection(tx, userId, id))).toMatchObject({
      doseMg: 2.5,
    });
    expect(await as(me, (tx, userId) => deleteInjection(tx, userId, id))).toBe(true);
    expect(await as(me, listInjections)).toHaveLength(2);
  });
});

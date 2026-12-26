import { getTableConfig, PgTable } from "drizzle-orm/pg-core";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import * as schema from "@/server/db/schema";
import { deleteUser, ensureUser } from "@/server/db/users";
import { seedFictionalPerson } from "../scripts/seed-data";
import { createTestDb } from "./helpers/db";

const childTables = (Object.values(schema) as unknown[])
  .filter((value): value is PgTable => value instanceof PgTable)
  .filter((table) => table !== schema.users)
  .map((table) => ({ name: getTableConfig(table).name, table }));

let test: Awaited<ReturnType<typeof createTestDb>>;
beforeAll(async () => {
  test = await createTestDb();
});
afterAll(() => test.close());

describe("deleting an account", () => {
  it.each(childTables)("$name belongs to a user and cascades", ({ table }) => {
    const ownerKey = getTableConfig(table).foreignKeys.find(
      (key) => key.reference().foreignTable === schema.users,
    );
    expect(ownerKey?.onDelete).toBe("cascade");
    expect(ownerKey?.reference().columns[0]?.notNull).toBe(true);
  });

  it("removes every row of that person and nobody else's", async () => {
    const { db } = test;
    const target = await seedFictionalPerson(db);
    const other = await ensureUser(db, "fictional_other");
    await db.insert(schema.proteinEntries).values({
      userId: other.id,
      localDate: "2026-01-02",
      grams: 10,
    });

    for (const { name, table } of childTables) {
      expect(await db.$count(table), `seed should fill ${name}`).toBeGreaterThan(0);
    }

    await deleteUser(db, target);

    for (const { name, table } of childTables) {
      const expected = name === "protein_entries" ? 1 : 0;
      expect(await db.$count(table), name).toBe(expected);
    }
    expect(await db.select({ id: schema.users.id }).from(schema.users)).toEqual([{ id: other.id }]);
  });
});

describe("keeping people apart", () => {
  it("refuses an injection that points at another person's treatment", async () => {
    const { db } = test;
    const owner = await ensureUser(db, "fictional_owner");
    const intruder = await ensureUser(db, "fictional_intruder");
    const [treatment] = await db
      .insert(schema.treatments)
      .values({
        userId: owner.id,
        medication: "tirzepatide",
        presentation: "vial",
        startedOn: "2026-01-01",
      })
      .returning();

    const insertAs = (userId: string) =>
      db.insert(schema.injections).values({
        userId,
        treatmentId: treatment!.id,
        injectedAt: new Date("2026-01-01T12:00:00Z"),
        doseMg: 2.5,
        site: "arm",
      });

    await expect(insertAs(intruder.id)).rejects.toMatchObject({
      cause: { constraint: "injections_treatment_owner_fk" },
    });
    await expect(insertAs(owner.id)).resolves.toBeDefined();
  });

  it("returns the same account for the same session and a different one for another", async () => {
    const first = await ensureUser(test.db, "fictional_same");
    const again = await ensureUser(test.db, "fictional_same");
    const someoneElse = await ensureUser(test.db, "fictional_else");
    expect(again.id).toBe(first.id);
    expect(someoneElse.id).not.toBe(first.id);
  });
});

describe("value limits", () => {
  it.each([-1, 11])("rejects hunger %i, outside 0 to 10", async (hunger) => {
    const { id: userId } = await ensureUser(test.db, "fictional_limits");
    await expect(
      test.db
        .insert(schema.dailyCheckins)
        .values({ userId, localDate: "2026-01-03", hunger, craving: 5 }),
    ).rejects.toMatchObject({ cause: { constraint: "daily_checkins_hunger_range" } });
  });
});

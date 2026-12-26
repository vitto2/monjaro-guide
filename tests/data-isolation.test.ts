import { inspect } from "node:util";
import { eq, sql } from "drizzle-orm";
import { getTableConfig, PgTable } from "drizzle-orm/pg-core";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { asUser } from "@/server/db/as-user";
import { withSafeErrors } from "@/server/db/safe-error";
import * as schema from "@/server/db/schema";
import { deleteUser, ensureUser } from "@/server/db/users";
import { seedFictionalPerson } from "../scripts/seed-data";
import { createTestDb } from "./helpers/db";

const tables = (Object.values(schema) as unknown[])
  .filter((value): value is PgTable => value instanceof PgTable)
  .map((table) => ({ name: getTableConfig(table).name, table }));

let test: Awaited<ReturnType<typeof createTestDb>>;
let owner: string;
let intruder: string;
beforeAll(async () => {
  test = await createTestDb();
  owner = await seedFictionalPerson(test.db);
  intruder = (await ensureUser(test.db, "fictional_intruder")).id;
});
afterAll(() => test.close());

const PRIVATE_NOTE = "private note that must not leak";

/** Fails on purpose: the dose must be positive. */
const insertInvalidInjection = (db: typeof test.db) =>
  db.insert(schema.injections).values({
    userId: owner,
    treatmentId: crypto.randomUUID(),
    injectedAt: new Date("2026-01-01T12:00:00Z"),
    doseMg: -1,
    site: "arm",
    notes: PRIVATE_NOTE,
  });

describe("queries that forget to filter by user", () => {
  it.each(tables)("$name has row level security", async ({ name }) => {
    const { rows } = await test.db.execute<{ enabled: boolean }>(
      sql`select relrowsecurity as enabled from pg_class where oid = ${name}::regclass`,
    );
    expect(rows[0]?.enabled).toBe(true);
  });

  it.each(tables)("only return the person's own rows from $name", async ({ name, table }) => {
    const count = (userId: string) => asUser(test.db, userId, (tx) => tx.$count(table));
    expect(await count(owner)).toBeGreaterThan(0);
    expect(await count(intruder)).toBe(name === "users" ? 1 : 0);
  });

  it("cannot change or delete someone else's rows", async () => {
    const changed = await asUser(test.db, intruder, (tx) =>
      tx.update(schema.proteinEntries).set({ grams: 999 }).returning(),
    );
    const deleted = await asUser(test.db, intruder, (tx) =>
      tx.delete(schema.injections).returning(),
    );
    expect([changed, deleted]).toEqual([[], []]);
  });

  it("cannot create a row in someone else's name", async () => {
    const attempt = asUser(test.db, intruder, (tx) =>
      tx.insert(schema.proteinEntries).values({ userId: owner, localDate: "2026-01-05", grams: 1 }),
    );
    await expect(attempt).rejects.toMatchObject({ code: "42501" });
  });

  it("see nothing when no person was set", async () => {
    const seen = await test.db.transaction(async (tx) => {
      await tx.execute(sql`set local role app_user`);
      return tx.$count(schema.users);
    });
    expect(seen).toBe(0);
  });
});

describe("restricted role", () => {
  it("cannot rewrite or erase the consent history", async () => {
    await expect(
      asUser(test.db, owner, (tx) => tx.update(schema.consents).set({ textVersion: "other" })),
    ).rejects.toMatchObject({ code: "42501" });
    await expect(asUser(test.db, owner, (tx) => tx.delete(schema.consents))).rejects.toMatchObject({
      code: "42501",
    });
  });

  it("does not stay active after the transaction, even when it fails", async () => {
    await asUser(test.db, owner, insertInvalidInjection as never).catch(() => {});
    const { rows } = await test.db.execute(
      sql`select current_user as role, current_setting('app.user_id', true) as person`,
    );
    expect(rows[0]).toMatchObject({ role: "postgres", person: "" });
  });

  it("lets people delete their own account, with everything in it", async () => {
    const leaving = (await ensureUser(test.db, "fictional_leaving")).id;
    await asUser(test.db, leaving, (tx) =>
      tx
        .insert(schema.proteinEntries)
        .values({ userId: leaving, localDate: "2026-01-05", grams: 1 }),
    );
    await asUser(test.db, leaving, (tx) => deleteUser(tx, leaving));
    const left = await test.db.$count(
      schema.proteinEntries,
      eq(schema.proteinEntries.userId, leaving),
    );
    expect(left).toBe(0);
  });
});

describe("database errors", () => {
  it("never carry the values that were being saved", async () => {
    const raw: unknown = await insertInvalidInjection(test.db).catch((error: unknown) => error);
    expect(inspect(raw), "the driver does expose them").toContain(PRIVATE_NOTE);

    const safe: unknown = await withSafeErrors(() => insertInvalidInjection(test.db)).catch(
      (error: unknown) => error,
    );
    expect(inspect(safe, { depth: null, showHidden: true })).not.toContain(PRIVATE_NOTE);
    expect(safe).toMatchObject({ code: "23514", constraint: "injections_dose_positive" });
  });

  it("let other errors through, such as a redirect", async () => {
    const redirect = new Error("NEXT_REDIRECT");
    await expect(withSafeErrors(() => Promise.reject(redirect))).rejects.toBe(redirect);
  });
});

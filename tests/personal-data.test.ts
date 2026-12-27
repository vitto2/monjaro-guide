import { eq, getTableColumns } from "drizzle-orm";
import { getTableConfig, PgTable } from "drizzle-orm/pg-core";
import { beforeEach, describe, expect, it } from "vitest";
import { asUser } from "@/server/db/as-user";
import * as schema from "@/server/db/schema";
import { ensureUser } from "@/server/db/users";
import { getActiveConsent, getPastConsent, grantConsent } from "@/server/records/consent";
import { eraseHealthData, exportPersonalData } from "@/server/records/personal-data";
import { FICTIONAL_CLERK_ID, seedFictionalPerson } from "../scripts/seed-data";
import { createTestDb } from "./helpers/db";

const { db } = await createTestDb();
const signIn = {
  emails: ["pessoa@example.com"],
  createdAt: new Date("2026-01-01T12:00:00Z"),
  lastSignInAt: null,
};
const tables = (Object.values(schema) as unknown[])
  .filter((value): value is PgTable => value instanceof PgTable)
  .map((table) => ({ name: getTableConfig(table).name, table }));

let owner: string;
let other: string;
beforeEach(async () => {
  owner = await seedFictionalPerson(db);
  other = (await ensureUser(db, "fictional_other")).id;
});
const exportAs = async (userId: string) =>
  JSON.parse(
    JSON.stringify(await asUser(db, userId, (tx) => exportPersonalData(tx, userId, signIn))),
  ) as Record<string, unknown>;

describe("downloading my data", () => {
  // Ids mean nothing outside the database, and the Clerk id is shown as the e-mail.
  const internal = new Set(["id", "userId", "treatmentId", "clerkUserId", "purpose"]);

  it.each(tables)("includes every column of $name", async ({ table }) => {
    const [row] = await db.select().from(table).limit(1);
    expect(row, "the seed fills every table").toBeDefined();
    const file = await exportAs(owner);
    const sections = Object.values(file).flat() as unknown[];
    const wanted = Object.keys(getTableColumns(table)).filter((column) => !internal.has(column));
    // One section must have at least as many fields as the table has columns worth showing.
    const isSection = (value: unknown) =>
      typeof value === "object" && value !== null && Object.keys(value).length === wanted.length;
    expect(sections.some(isSection)).toBe(true);
  });

  it("shows readable values and never another person's records", async () => {
    const mine = JSON.stringify(await exportAs(owner));
    expect(mine).toContain("Registro fictício");
    expect(mine).toContain("Barriga (abdome)");
    expect(mine).not.toContain(FICTIONAL_CLERK_ID);

    const { aplicacoes, tratamentos, autorizacoes } = await exportAs(other);
    expect([aplicacoes, tratamentos, autorizacoes]).toEqual([[], [], []]);
  });
});

describe("erasing health records", () => {
  it("empties every health table, ends the consent and keeps the account", async () => {
    await grantConsent(db, owner, { edMode: true });
    await asUser(db, owner, (tx) => eraseHealthData(tx, owner));

    for (const { name, table } of tables) {
      const kept = ["users", "consents", "account_activity"].includes(name);
      const rows = await asUser(db, owner, (tx) => tx.$count(table));
      expect(rows > 0, name).toBe(kept);
    }
    expect(await getActiveConsent(db, owner)).toBeNull();
    expect(await getPastConsent(db, owner)).toBe("withdrawn");
  });

  it("does not touch anyone else", async () => {
    const count = () => db.$count(schema.injections, eq(schema.injections.userId, owner));
    const before = await count();
    await asUser(db, other, (tx) => eraseHealthData(tx, other));
    // Even asking for someone else's records by mistake.
    await asUser(db, other, (tx) => eraseHealthData(tx, owner));
    expect(await count()).toBe(before);
  });
});

import { eq, sql } from "drizzle-orm";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { asUser } from "@/server/db/as-user";
import { accountActivity } from "@/server/db/schema";
import { ensureUser } from "@/server/db/users";
import { listActivity, recordActivity, SAME_EVENT_PER_HOUR } from "@/server/records/activity";
import { createTestDb } from "./helpers/db";

const { db } = await createTestDb();
const person = async (name: string) => (await ensureUser(db, name)).id;
const record = (id: string) =>
  asUser(db, id, (tx) => recordActivity(tx, id, "unknown_record_refused"));
const list = (id: string) => asUser(db, id, (tx) => listActivity(tx, id));
const monthsAgo = (months: number) => sql`now() - make_interval(months => ${months})`;

let mine: string;
let other: string;
beforeEach(async () => {
  await db.delete(accountActivity);
  mine = await person("fictional_mine");
  other = await person("fictional_other");
  vi.spyOn(console, "warn").mockImplementation(() => {});
});

describe("activity of the account", () => {
  it("shows each person only what happened in their own account", async () => {
    await record(mine);
    expect(await list(mine)).toMatchObject([{ event: "unknown_record_refused" }]);
    expect(await list(other)).toEqual([]);
  });

  it("puts what repeats on a day of São Paulo in one line, so it hides nothing", async () => {
    const add = (event: "data_exported" | "unknown_record_refused", at: string) =>
      db.insert(accountActivity).values({ userId: mine, event, createdAt: new Date(at) });
    const day = new Date(Date.now() - 48 * 3600_000).toISOString().slice(0, 10);
    const nextDay = new Date(Date.now() - 24 * 3600_000).toISOString().slice(0, 10);
    await add("data_exported", `${day}T12:00:00Z`);
    for (let minute = 10; minute < 40; minute++)
      await add("unknown_record_refused", `${day}T23:${minute}:00Z`);
    // Still the same day in São Paulo, and then the next one.
    await add("unknown_record_refused", `${nextDay}T02:59:00Z`);
    await add("unknown_record_refused", `${nextDay}T03:00:00Z`);
    expect(await list(mine)).toEqual([
      { event: "unknown_record_refused", last: new Date(`${nextDay}T03:00:00Z`), times: 1 },
      { event: "unknown_record_refused", last: new Date(`${nextDay}T02:59:00Z`), times: 31 },
      { event: "data_exported", last: new Date(`${day}T12:00:00Z`), times: 1 },
    ]);
  });

  it("writes to the server log without saying who it was", async () => {
    await record(mine);
    expect(vi.mocked(console.warn).mock.calls).toEqual([
      ['{"type":"security","event":"unknown_record_refused"}'],
    ]);
  });

  it("does not let an attack fill the database", async () => {
    for (let index = 0; index < SAME_EVENT_PER_HOUR + 3; index++) await record(mine);
    expect(await db.$count(accountActivity)).toBe(SAME_EVENT_PER_HOUR);
    await asUser(db, mine, (tx) => recordActivity(tx, mine, "data_exported"));
    expect(await db.$count(accountActivity)).toBe(SAME_EVENT_PER_HOUR + 1);
  });

  it("forgets what is older than 6 months, from every account, and nothing newer", async () => {
    await db.insert(accountActivity).values([
      { userId: other, event: "data_exported", createdAt: monthsAgo(7) },
      { userId: other, event: "health_records_erased", createdAt: monthsAgo(5) },
    ]);
    await record(mine);
    const left = await db
      .select({ event: accountActivity.event })
      .from(accountActivity)
      .where(eq(accountActivity.userId, other));
    expect(left).toEqual([{ event: "health_records_erased" }]);
  });

  it("cannot be erased or rewritten, not even by the owner of the account", async () => {
    await record(mine);
    const denied = { code: "42501" };
    await expect(asUser(db, mine, (tx) => tx.delete(accountActivity))).rejects.toMatchObject(
      denied,
    );
    await expect(
      asUser(db, mine, (tx) => tx.update(accountActivity).set({ event: "data_exported" })),
    ).rejects.toMatchObject(denied);
  });
});

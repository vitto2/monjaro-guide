import { expect, it } from "vitest";
import { asUser } from "@/server/db/as-user";
import { injections } from "@/server/db/schema";
import { ensureUser } from "@/server/db/users";
import { hasReachedLimit, HOURLY_LIMIT } from "@/server/records/limits";
import { createTreatment, getTreatment } from "@/server/records/treatment";
import { createTestDb } from "./helpers/db";

const { db } = await createTestDb();

it("stops an account that sends too many records, and only that one, for an hour", async () => {
  const person = async (name: string) => {
    const { id } = await ensureUser(db, name);
    await createTreatment(db, id, {
      presentation: "pen",
      startedOn: "2026-01-01",
      doseMg: 2.5,
      doseStartedOn: "2026-01-01",
    });
    return { id, treatmentId: (await getTreatment(db, id))!.id };
  };
  const busy = await person("fictional_busy");
  const calm = await person("fictional_calm");
  const reached = (id: string) => asUser(db, id, (tx) => hasReachedLimit(tx, id, "injections"));
  const add = (count: number, from: number) =>
    db.insert(injections).values(
      Array.from({ length: count }, (_, index) => ({
        userId: busy.id,
        treatmentId: busy.treatmentId,
        injectedAt: new Date(Date.UTC(2026, 0, 2, 0, from + index)),
        doseMg: 2.5,
        site: "arm" as const,
      })),
    );

  await add(HOURLY_LIMIT - 1, 0);
  expect(await reached(busy.id)).toBe(false);
  await add(1, HOURLY_LIMIT);
  expect(await reached(busy.id)).toBe(true);
  expect(await reached(calm.id)).toBe(false);

  await db.update(injections).set({ createdAt: new Date(Date.now() - 61 * 60 * 1000) });
  expect(await reached(busy.id)).toBe(false);
});

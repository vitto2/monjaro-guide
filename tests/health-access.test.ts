import { globSync, readFileSync } from "node:fs";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { withHealthConsent, withTreatment } from "@/server/auth/health-access";
import * as schema from "@/server/db/schema";
import { asUser } from "@/server/db/as-user";
import { ensureUser } from "@/server/db/users";
import { grantConsent, revokeConsent } from "@/server/records/consent";
import { listInjections } from "@/server/records/injections";
import { createTestDb } from "./helpers/db";

const { session } = vi.hoisted(() => ({ session: { db: undefined as never, userId: "" } }));

vi.mock("next/navigation", () => ({
  redirect: (path: string) => {
    throw new Error(`redirect ${path}`);
  },
}));
vi.mock("@/server/auth/current-user", () => ({
  withCurrentUser: (run: (tx: never, userId: string) => Promise<unknown>) =>
    asUser(session.db, session.userId, (tx) => run(tx as never, session.userId)),
}));

const test = await createTestDb();
beforeEach(async () => {
  session.db = test.db as never;
  session.userId = (await ensureUser(test.db, crypto.randomUUID())).id;
});

describe("health data without consent", () => {
  const write = () =>
    withHealthConsent((tx, userId) =>
      tx
        .insert(schema.proteinEntries)
        .values({ userId, localDate: "2026-01-01", grams: 1 })
        .returning(),
    );

  it("is not saved before the consent", async () => {
    await expect(write()).rejects.toThrow("redirect /painel/comecar");
    expect(await test.db.$count(schema.proteinEntries)).toBe(0);
  });

  it("is saved with it, and neither saved nor read after it is withdrawn", async () => {
    await grantConsent(test.db, session.userId, { edMode: false });
    await expect(write()).resolves.toHaveLength(1);

    await revokeConsent(test.db, session.userId);
    await expect(write()).rejects.toThrow("redirect /painel/comecar");
    await expect(withHealthConsent(listInjections)).rejects.toThrow("redirect /painel/comecar");
  });

  it("stops counting when the text changes", async () => {
    await test.db
      .insert(schema.consents)
      .values({ userId: session.userId, purpose: "health_data", textVersion: "old" });
    await expect(write()).rejects.toThrow("redirect /painel/comecar");
  });

  it("asks for the treatment first", async () => {
    await grantConsent(test.db, session.userId, { edMode: false });
    await expect(withTreatment(listInjections)).rejects.toThrow("redirect /painel/tratamento");
  });
});

describe("screens and actions", () => {
  // Giving and withdrawing consent, the rights over the data and the activity of the account,
  // which says nothing about health, must work without one.
  const allowed = [
    "comecar/page.tsx",
    "comecar/actions.ts",
    "conta/actions.ts",
    "meus-dados/actions.ts",
    "account-activity.tsx",
  ];
  const files = globSync("src/app/(account)/painel/**/*.{ts,tsx}").map((file) =>
    file.replaceAll("\\", "/"),
  );

  it("reach records only through the consent check", () => {
    const direct = files.filter((file) => readFileSync(file, "utf8").includes("auth/current-user"));
    expect(direct).toHaveLength(allowed.length);
    for (const file of direct)
      expect(
        allowed.some((path) => file.endsWith(path)),
        file,
      ).toBe(true);
  });
});

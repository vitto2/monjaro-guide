import { sql } from "drizzle-orm";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { asSignIn, asUser } from "@/server/db/as-user";
import { injections, users } from "@/server/db/schema";
import { deleteUserBySignIn, ensureUser } from "@/server/db/users";
import {
  APP_LOGIN,
  appLoginStatements,
  isSameDatabase,
  replaceDatabaseUrl,
  withAppLogin,
} from "../scripts/app-login";
import { FICTIONAL_CLERK_ID, seedFictionalPerson } from "../scripts/seed-data";
import { createTestDb } from "./helpers/db";

const PASSWORD = "fictional-password-fictional-password";

describe("app connected with its own database user", () => {
  let test: Awaited<ReturnType<typeof createTestDb>>;
  let owner: string;
  beforeAll(async () => {
    test = await createTestDb();
    owner = await seedFictionalPerson(test.db);
    for (const statement of appLoginStatements(PASSWORD, false))
      await test.db.execute(sql.raw(statement));
    await test.db.execute(sql.raw(`set session authorization ${APP_LOGIN}`));
  });
  afterAll(() => test.close());

  it.each([
    "select * from users",
    "select * from injections",
    "delete from users",
    "drop table injections",
    "alter table users disable row level security",
    "create table extra (id int)",
    "create role other",
  ])("cannot run: %s", async (statement) => {
    await expect(test.db.execute(sql.raw(statement))).rejects.toMatchObject({
      cause: { code: "42501" },
    });
  });

  it("opens an account on the first visit and finds it on the next", async () => {
    const visit = () => asSignIn(test.db, "fictional_new", (tx) => ensureUser(tx, "fictional_new"));
    const first = await visit();
    expect(await visit()).toEqual(first);
  });

  it("reaches only the person of the session", async () => {
    expect(await asUser(test.db, owner, (tx) => tx.$count(injections))).toBeGreaterThan(0);
    const other = await asSignIn(test.db, "fictional_new", (tx) => ensureUser(tx, "fictional_new"));
    expect(await asUser(test.db, other.id, (tx) => tx.$count(injections))).toBe(0);
  });

  it("knows only the account, and no health record, before the person is identified", async () => {
    const seen = await asSignIn(test.db, FICTIONAL_CLERK_ID, async (tx) => [
      await tx.$count(users),
      await tx.$count(injections),
    ]);
    expect(seen).toEqual([1, 0]);
  });

  it("cannot open or delete an account for someone else's sign-in", async () => {
    await expect(
      asSignIn(test.db, "fictional_new", (tx) => ensureUser(tx, "fictional_victim")),
    ).rejects.toMatchObject({ code: "42501" });
    await asSignIn(test.db, "fictional_new", (tx) => deleteUserBySignIn(tx, FICTIONAL_CLERK_ID));
    expect(await asUser(test.db, owner, (tx) => tx.$count(users))).toBe(1);
  });
});

describe("the address in .env.local", () => {
  const direct = "postgresql://owner:old@ep-a.sa-east-1.aws.neon.tech/neondb?sslmode=verify-full";
  const pooled = direct.replace("ep-a.", "ep-a-pooler.");

  it("changes only the user and the password, on its own line", () => {
    const file = `# note\r\nKEY=a$1b\r\nDATABASE_URL="${pooled}"\r\nDATABASE_URL_UNPOOLED="${direct}"\r\n`;
    const result = replaceDatabaseUrl(file, withAppLogin(pooled, PASSWORD));
    expect(result).toBe(
      file.replace("owner:old@ep-a-pooler", `${APP_LOGIN}:${PASSWORD}@ep-a-pooler`),
    );
  });

  it("refuses a file without the line, another database and an unsafe password", () => {
    expect(() => replaceDatabaseUrl("OTHER=1", pooled)).toThrow();
    expect(isSameDatabase(pooled, direct)).toBe(true);
    expect(isSameDatabase(pooled, direct.replace("ep-a", "ep-b"))).toBe(false);
    expect(() => appLoginStatements("x'; drop table users; --".padEnd(40, "x"), true)).toThrow();
  });
});

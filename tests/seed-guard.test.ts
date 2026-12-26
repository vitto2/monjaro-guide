import { describe, expect, it } from "vitest";
import { assertSeedAllowed } from "../scripts/seed-guard";

const allowed = {
  ALLOW_FICTIONAL_SEED: "true",
  DATABASE_URL_UNPOOLED: "postgresql://localhost/example",
};

describe("assertSeedAllowed", () => {
  it("accepts an explicitly allowed development database", () => {
    expect(assertSeedAllowed(allowed)).toBe(allowed.DATABASE_URL_UNPOOLED);
  });

  it.each([
    ["NODE_ENV is production", { ...allowed, NODE_ENV: "production" }],
    ["VERCEL_ENV is production", { ...allowed, VERCEL_ENV: "production" }],
    ["the permission is missing", { ...allowed, ALLOW_FICTIONAL_SEED: undefined }],
    ["there is no database address", { ...allowed, DATABASE_URL_UNPOOLED: undefined }],
  ])("refuses when %s", (_reason, env) => {
    expect(() => assertSeedAllowed(env)).toThrow(/Refusing to seed/);
  });
});

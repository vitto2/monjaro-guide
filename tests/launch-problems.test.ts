import { describe, expect, it } from "vitest";
import { APP_LOGIN } from "../scripts/app-login";
import { findLaunchProblems, type LaunchFacts } from "../scripts/launch-problems";

const SECRET = "fictional-secret";
const ready: LaunchFacts = {
  env: {
    NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY: "pk_live_x",
    CLERK_SECRET_KEY: `sk_live_${SECRET}`,
    CLERK_WEBHOOK_SIGNING_SECRET: `whsec_${SECRET}`,
    APP_URL: "https://app.example.com",
    DATABASE_URL: `postgresql://${APP_LOGIN}:${SECRET}@ep-a-pooler.sa-east-1.aws.neon.tech/db`,
  },
  missingOperatorFields: [],
  draftLegalTexts: [],
  draftClinicalItems: 0,
};
const withEnv = (env: LaunchFacts["env"]) =>
  findLaunchProblems({ ...ready, env: { ...ready.env, ...env } }).map(({ text }) => text);

describe("launch check", () => {
  it("finds nothing when everything is ready", () => {
    expect(findLaunchProblems(ready)).toEqual([]);
  });

  it.each([
    ["test keys", { CLERK_SECRET_KEY: `sk_test_${SECRET}` }, /CLERK_SECRET_KEY/],
    ["no webhook secret", { CLERK_WEBHOOK_SIGNING_SECRET: "" }, /WEBHOOK/],
    ["an address without https", { APP_URL: "http://app.example.com" }, /APP_URL/],
    [
      "the owner of the database",
      { DATABASE_URL_UNPOOLED: `postgresql://o:${SECRET}@h/db` },
      /dono/,
    ],
    ["fictional data allowed", { ALLOW_FICTIONAL_SEED: "true" }, /SEED/],
  ])("refuses %s, without showing the value", (_case, env, message) => {
    const problems = withEnv(env);
    expect(problems).toHaveLength(1);
    expect(problems[0]).toMatch(message);
    expect(problems[0]).not.toContain(SECRET);
  });

  it("refuses the app connected as the owner or to another region", () => {
    const address = ready.env.DATABASE_URL ?? "";
    expect(withEnv({ DATABASE_URL: address.replace(APP_LOGIN, "neondb_owner") })).toHaveLength(1);
    expect(withEnv({ DATABASE_URL: address.replace("sa-east-1", "us-east-1") })).toHaveLength(1);
    expect(withEnv({ DATABASE_URL: "not an address" })).toHaveLength(2);
  });

  it("refuses drafts and empty facts", () => {
    const problems = findLaunchProblems({
      ...ready,
      missingOperatorFields: ["e-mail de contato"],
      draftLegalTexts: ["Termos de uso"],
      draftClinicalItems: 3,
    });
    expect(problems.map(({ group }) => group)).toEqual(["Textos", "Textos", "Textos"]);
  });
});

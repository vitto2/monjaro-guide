import { globSync, readFileSync } from "node:fs";
import { getTableConfig, PgTable } from "drizzle-orm/pg-core";
import { describe, expect, it } from "vitest";
import { HEALTH_CONSENT } from "@/content/legal/consent";
import { COOKIE_POLICY, COOKIES } from "@/content/legal/cookies";
import { DATA_INVENTORY, TABLES_NOT_IN_USE } from "@/content/legal/data-inventory";
import { PRIVACY } from "@/content/legal/privacy";
import { TERMS } from "@/content/legal/terms";
import { accountPolicy, publicPolicy } from "@/lib/content-security-policy";
import * as schema from "@/server/db/schema";
import { operator } from "@/config/operator";
import packageJson from "../package.json";

const normalize = (file: string) => file.replaceAll("\\", "/");
const code = globSync("src/**/*.{ts,tsx}").map((file) => ({
  file: normalize(file),
  text: readFileSync(file, "utf8"),
}));
const everything = (value: unknown) => JSON.stringify(value);

describe("privacy policy", () => {
  const documented = new Set(DATA_INVENTORY.flatMap((item) => item.columns));
  const tables = (Object.values(schema) as unknown[])
    .filter((value): value is PgTable => value instanceof PgTable)
    .map(getTableConfig);
  const linkOnly = ["id", "user_id", "treatment_id"];
  const stored = tables
    .filter(({ name }) => !(TABLES_NOT_IN_USE as readonly string[]).includes(name))
    .flatMap(({ name, columns }) =>
      columns
        .filter((column) => !linkOnly.includes(column.name))
        .map((column) => `${name}.${column.name}`),
    );

  it("describes every column that is stored, and none that does not exist", () => {
    expect([...documented].sort()).toEqual([...stored].sort());
  });

  it("asks for consent for everything it calls health data", () => {
    for (const { what, basis, sensitive } of DATA_INVENTORY)
      expect(basis.startsWith("Consentimento"), what).toBe(sensitive);
  });

  it("is right that no screen writes the tables of the next phase", () => {
    const names = /symptomEntries|dailyCheckins|proteinEntries|edScreenings/;
    const users = code.filter(({ text }) => names.test(text)).map(({ file }) => file);
    expect(users.sort()).toEqual([
      "src/server/db/schema.ts",
      "src/server/records/personal-data.ts",
    ]);
  });
});

describe("cookie policy", () => {
  // Hosts and packages of the usual trackers. The policy says there are none.
  const trackers =
    /google-?(analytics|tagmanager)|googletagmanager|gtag\(|fbq\(|connect\.facebook|hotjar|clarity\.ms|mixpanel|segment\.(io|com)|amplitude|posthog|@vercel\/(analytics|speed-insights)|sentry/i;

  it("is right that there are no trackers in the code or in the packages", () => {
    const packages = { ...packageJson.dependencies, ...packageJson.devDependencies };
    expect(Object.keys(packages).filter((name) => trackers.test(name))).toEqual([]);
    expect(code.filter(({ text }) => trackers.test(text)).map(({ file }) => file)).toEqual([]);
  });

  it("is backed by a security policy that only lets the login provider in", () => {
    const account = accountPolicy({ nonce: "n", clerkHost: "login.example", isDevelopment: false });
    const hosts = (policy: string) => [...new Set(policy.match(/https:\/\/[^\s;]+/g) ?? [])];
    expect(hosts(publicPolicy({ isDevelopment: false }))).toEqual([]);
    expect(hosts(account).sort()).toEqual([
      "https://*.protect.clerk.com",
      "https://*.protect.clerk.com:*",
      "https://challenges.cloudflare.com",
      "https://img.clerk.com",
      "https://login.example",
    ]);
  });

  it("knows every place that uses the storage of the browser", () => {
    const storage = /localStorage|sessionStorage|indexedDB|document\.cookie|next\/headers/;
    const users = code.filter(({ text }) => storage.test(text)).map(({ file }) => file);
    expect(users.sort()).toEqual([
      "src/components/cookie-consent.tsx",
      "src/server/auth/sign-in-account.ts",
    ]);
  });

  it("says there is nothing to refuse only while everything is essential", () => {
    const onlyEssential = COOKIES.every((item) => item.category === "essential");
    expect(everything(COOKIE_POLICY).includes("não há nada para aceitar ou recusar")).toBe(
      onlyEssential,
    );
  });
});

describe("terms of use", () => {
  it.each([
    "não substitui o acompanhamento médico",
    "não faz diagnóstico",
    "não prescreve",
    "não determina qual dose",
    "não recomenda aumentos nem reduções de dose",
    "foi informado por você",
  ])("says that the app %s", (statement) => {
    expect(everything(TERMS)).toContain(statement);
  });

  it("does not try to escape all responsibility", () => {
    expect(everything(TERMS)).not.toMatch(/não (nos responsabilizamos|somos responsáveis)|isent/i);
  });
});

describe("legal texts", () => {
  it.each([PRIVACY, TERMS, COOKIE_POLICY])("$title is still marked as a draft", (text) => {
    expect(text.version).toMatch(/^\d{4}-\d{2}-\d{2}\.\d+-rascunho$/);
    expect(everything(text)).not.toMatch(/mo[u]?njaro|ozempic|wegovy|zepbound/i);
    const ids = text.sections.map(({ id }) => id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("keep the personal data of who offers the app out of this public repository", () => {
    const source = readFileSync("src/config/operator.ts", "utf8");
    for (const field of ["name", "taxId", "address", "contactEmail", "privacyContact"])
      expect(source).toMatch(new RegExp(`${field}: \\{[^}]*variable: "OPERATOR_`));
    expect(readFileSync(".env.example", "utf8")).not.toMatch(/^OPERATOR_\w+=./m);
  });

  it("name what each person allows, each in its own box", () => {
    const labels = [
      HEALTH_CONSENT.label,
      HEALTH_CONSENT.transfer.label,
      HEALTH_CONSENT.terms.label,
    ];
    expect(new Set(labels).size).toBe(3);
    expect(HEALTH_CONSENT.transfer.label).toContain("fora do Brasil");
    expect(HEALTH_CONSENT.terms.version).toBe(TERMS.version);
  });

  it("show what is missing instead of inventing it", () => {
    for (const field of ["name", "taxId", "address"] as const)
      expect(everything(PRIVACY)).toContain(operator(field));
  });
});

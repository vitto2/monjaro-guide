import { globSync, readFileSync } from "node:fs";
import { expect, it } from "vitest";

// recordActivity() passes on the name it received, which the compiler limits to a closed list.
const code = globSync("src/**/*.{ts,tsx}")
  .filter((file) => !file.endsWith("activity.ts"))
  .map((file) => readFileSync(file, "utf8"));

it("only reports fixed names, never something about the person", () => {
  const calls = code.flatMap((text) => [
    ...text.matchAll(/reportSecurityEvent\(([^)]*)\)/g),
    ...text.matchAll(/recordActivity\(\w+, \w+, ([^)]*)\)/g),
  ]);
  const values = calls.map((match) => match[1] ?? "").filter((value) => !value.includes(": "));
  expect(values.length).toBeGreaterThanOrEqual(7);
  for (const value of values) expect(value).toMatch(/^"[a-z_]+"$/);
});

it.each([
  ["painel/aplicacoes/actions.ts", "refuseUnknownRecord()"],
  ["painel/aplicacoes/[id]/page.tsx", "refuseUnknownRecord()"],
  ["painel/tratamento/actions.ts", "refuseUnknownRecord()"],
  ["painel/meus-dados/actions.ts", "data_exported"],
  ["painel/meus-dados/actions.ts", "health_records_erased"],
  ["painel/meus-dados/actions.ts", "account_deleted"],
])("%s leaves a trace of %s", (file, event) => {
  expect(readFileSync(`src/app/(account)/${file}`, "utf8")).toContain(event);
});

import { globSync, readFileSync } from "node:fs";
import { expect, it } from "vitest";

const code = globSync("src/**/*.{ts,tsx}").map((file) => readFileSync(file, "utf8"));

it("only reports fixed names, never something about the person", () => {
  const calls = code.flatMap((text) => [...text.matchAll(/reportSecurityEvent\(([^)]*)\)/g)]);
  const values = calls.map((match) => match[1] ?? "").filter((value) => !value.includes(": "));
  expect(values.length).toBeGreaterThan(8);
  for (const value of values) expect(value).toMatch(/^"[a-z_]+"$/);
});

it.each([
  ["painel/aplicacoes/actions.ts", "unknown_record_refused"],
  ["painel/aplicacoes/[id]/page.tsx", "unknown_record_refused"],
  ["painel/tratamento/actions.ts", "unknown_record_refused"],
  ["painel/meus-dados/actions.ts", "data_exported"],
  ["painel/meus-dados/actions.ts", "health_records_erased"],
  ["painel/meus-dados/actions.ts", "account_deleted"],
])("%s leaves a trace of %s", (file, event) => {
  expect(readFileSync(`src/app/(account)/${file}`, "utf8")).toContain(event);
});

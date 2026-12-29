import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { parseForm } from "@/lib/form-state";
import {
  doseToInput,
  formatDose,
  injectionSchema,
  newTreatmentSchema,
  NOTES_MAX,
  onboardingSchema,
  otherSites,
} from "@/lib/records";

beforeAll(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2026-03-10T15:00:00Z")); // 12:00 in Brasília
});
afterAll(() => vi.useRealTimers());

const form = (values: Record<string, string>) => {
  const data = new FormData();
  for (const [name, value] of Object.entries(values)) data.set(name, value);
  return data;
};
const injection = { site: "thigh", injectedAt: "2026-03-10T11:30", doseMg: "2,5", notes: "" };
const injectionErrors = (change: Record<string, string>) =>
  parseForm(injectionSchema, form({ ...injection, ...change })).error?.errors ?? {};

describe("injection form", () => {
  it("accepts a comma or a point and empty notes", () => {
    expect(parseForm(injectionSchema, form(injection)).data).toEqual({
      site: "thigh",
      injectedAt: new Date("2026-03-10T14:30:00Z"),
      doseMg: 2.5,
      notes: null,
    });
    expect(parseForm(injectionSchema, form({ ...injection, doseMg: "7.5" })).data?.doseMg).toBe(
      7.5,
    );
  });

  it.each(["", "0", "-1", "abc", "2,55", "250", "25", "15,5"])("refuses the dose %s", (doseMg) => {
    expect(injectionErrors({ doseMg })).toHaveProperty("doseMg");
  });

  it.each(["", "2026-03-10T13:00", "1026-03-10T11:00"])("refuses the time %s", (injectedAt) => {
    expect(injectionErrors({ injectedAt })).toHaveProperty("injectedAt");
  });

  it("refuses an unknown or missing site", () => {
    expect(injectionErrors({ site: "neck" })).toHaveProperty("site");
    const withoutSite = form(injection);
    withoutSite.delete("site");
    expect(parseForm(injectionSchema, withoutSite).error?.errors.site).toBe(
      "Escolha o local da aplicação.",
    );
  });

  it("limits the notes, counting a line break once", () => {
    expect(injectionErrors({ notes: "a".repeat(NOTES_MAX + 1) })).toHaveProperty("notes");
    expect(injectionErrors({ notes: "a\r\n".repeat(NOTES_MAX / 2) })).toEqual({});
  });

  it("gives back what was typed when something is wrong", () => {
    const { error } = parseForm(
      injectionSchema,
      form({ ...injection, doseMg: "abc", notes: "oi" }),
    );
    expect(error?.values).toMatchObject({ doseMg: "abc", notes: "oi", site: "thigh" });
  });
});

describe("treatment form", () => {
  const treatment = {
    presentation: "pen",
    startedOn: "2026-02-01",
    doseMg: "5",
    doseStartedOn: "2026-03-01",
  };
  const errors = (change: Record<string, string>) =>
    parseForm(newTreatmentSchema, form({ ...treatment, ...change })).error?.errors ?? {};

  it("accepts today and refuses tomorrow", () => {
    expect(errors({ doseStartedOn: "2026-03-10" })).toEqual({});
    expect(errors({ doseStartedOn: "2026-03-11" })).toHaveProperty("doseStartedOn");
  });

  it("refuses a dose older than the treatment", () => {
    expect(errors({ doseStartedOn: "2026-01-31" })).toHaveProperty("doseStartedOn");
  });
});

describe("consent form", () => {
  const all = { consent: "on", transfer: "on", terms: "on", adult: "on" };

  it("continues only with every required box", () => {
    expect(parseForm(onboardingSchema, form(all)).error).toBeUndefined();
  });

  it.each(Object.keys(all))("does not continue without %s", (missing) => {
    const values = Object.fromEntries(Object.entries(all).filter(([name]) => name !== missing));
    expect(parseForm(onboardingSchema, form(values)).error).toBeDefined();
  });
});

describe("labels", () => {
  it("writes doses the Brazilian way", () => {
    expect(formatDose(2.5)).toBe("2,5 mg");
    expect(doseToInput(12.5)).toBe("12,5");
  });

  it("never offers the last site as the alternative", () => {
    expect(otherSites("abdomen").map((site) => site.value)).toEqual(["thigh", "arm"]);
  });
});

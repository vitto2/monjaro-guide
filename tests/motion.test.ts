import { globSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync("src/app/globals.css", "utf8");

// Nausea is common in this treatment, and in an emergency nothing may be late.
describe("motion", () => {
  it("stops for people who asked their device for less motion", () => {
    expect(css).toMatch(/prefers-reduced-motion: reduce[\s\S]*animation-duration: 0\.01ms/);
  });

  it("never repeats", () => {
    expect(css).not.toMatch(/infinite|alternate/);
    for (const file of globSync("src/**/*.tsx"))
      expect(readFileSync(file, "utf8"), file).not.toMatch(/animate-(pulse|bounce|ping)/);
  });

  it("does not delay the emergency page", () => {
    const page = readFileSync("src/app/(public)/emergencia/page.tsx", "utf8");
    expect(page).toContain("data-still");
    expect(page).not.toMatch(/animate-|data-stagger|data-deep/);
  });
});

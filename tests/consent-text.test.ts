import { createHash } from "node:crypto";
import { expect, it } from "vitest";
import { HEALTH_CONSENT } from "@/content/legal/consent";

/** One line per version ever published. Never edit an old line: add a new one. */
const PUBLISHED: Record<string, string> = {
  "2026-12-26.1-rascunho": "d88bcd3118d083d9",
  "2026-12-26.2-rascunho": "2f5a22ec64446691",
  "2026-12-29.1-rascunho": "4afbd68a83577944",
};

it("changes the version whenever the consent text changes", () => {
  const { version, ...text } = HEALTH_CONSENT;
  const hash = createHash("sha256").update(JSON.stringify(text)).digest("hex").slice(0, 16);
  expect(PUBLISHED[version]).toBe(hash);
});

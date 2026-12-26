import { readFileSync } from "node:fs";
import { createContext, runInContext } from "node:vm";
import { describe, expect, it } from "vitest";

const ORIGIN = "https://app.example";

type Kind = "page" | "asset" | "navigation" | null;
type Classify = (request: { method: string; mode: string; url: string }, origin: string) => Kind;

const context = createContext({ self: { addEventListener() {} }, URL });
runInContext(readFileSync("public/sw.js", "utf8"), context);
const classifyRequest = context.classifyRequest as Classify;

const classify = (path: string, { method = "GET", mode = "navigate", origin = ORIGIN } = {}) =>
  classifyRequest({ method, mode, url: `${origin}${path}` }, ORIGIN);

describe("service worker policy", () => {
  it.each(["/emergencia", "/offline"])("stores the public page %s", (path) => {
    expect(classify(path)).toBe("page");
  });

  it.each(["/", "/painel", "/painel/aplicacoes", "/entrar", "/emergencia/outra"])(
    "never stores the page %s",
    (path) => {
      expect(classify(path)).toBe("navigation");
    },
  );

  it.each(["/api/export", "/painel?_rsc=abc", "/emergencia?_rsc=abc", "/manifest.webmanifest"])(
    "does not touch the data request %s",
    (path) => {
      expect(classify(path, { mode: "cors" })).toBeNull();
    },
  );

  it("does not touch form submissions or other sites", () => {
    expect(classify("/painel", { method: "POST" })).toBeNull();
    expect(classify("/emergencia", { origin: "https://other.example" })).toBeNull();
  });

  it("allows build assets", () => {
    expect(classify("/_next/static/chunks/a.js", { mode: "no-cors" })).toBe("asset");
  });
});

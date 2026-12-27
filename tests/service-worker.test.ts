import { readFileSync } from "node:fs";
import { createContext, runInContext } from "node:vm";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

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

describe("opening the emergency page", () => {
  type Answer = { ok: boolean; from: string };
  const STORED: Answer = { ok: true, from: "phone" };
  const open = (network: Promise<Answer>, stored: Answer | null = STORED) => {
    context.fetch = () => network;
    context.caches = { match: () => Promise.resolve(stored) };
    context.storeShell = () => Promise.resolve();
    const openPage = context.openPage as (event: object, path: string) => Promise<Answer>;
    return openPage({ request: {}, waitUntil: () => {} }, "/emergencia");
  };

  beforeEach(() => {
    vi.useFakeTimers();
    context.setTimeout = setTimeout;
  });
  afterEach(() => vi.useRealTimers());

  it("shows the newest page when the network answers", async () => {
    expect(await open(Promise.resolve({ ok: true, from: "network" }))).toMatchObject({
      from: "network",
    });
  });

  it("shows the stored copy after 2 seconds of a weak signal", async () => {
    const page = open(new Promise(() => {}));
    let answer: Answer | undefined;
    void page.then((value) => (answer = value));
    await vi.advanceTimersByTimeAsync(1999);
    expect(answer).toBeUndefined();
    await vi.advanceTimersByTimeAsync(1);
    expect(answer).toBe(STORED);
  });

  it("shows the stored copy when the server fails or there is no connection", async () => {
    expect(await open(Promise.resolve({ ok: false, from: "network" }))).toBe(STORED);
    expect(await open(Promise.reject(new Error("offline")))).toBe(STORED);
  });

  it("waits for the network when nothing is stored yet", async () => {
    const failed = { ok: false, from: "network" };
    expect(await open(Promise.resolve(failed), null)).toBe(failed);
  });
});

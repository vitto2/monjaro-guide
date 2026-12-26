import { NextRequest, type NextFetchEvent } from "next/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { GET } from "@/app/.well-known/security.txt/route";
import { authorizedParties } from "@/lib/app-origin";

const live = "pk_live_x";
const testing = "pk_test_x";

describe("address allowed to use a session", () => {
  it("is not checked while testing without an address", () => {
    expect(authorizedParties({ appUrl: "", publishableKey: testing })).toBeUndefined();
    expect(authorizedParties({ appUrl: undefined, publishableKey: undefined })).toBeUndefined();
  });

  it("keeps only the origin", () => {
    const appUrl = "https://app.example.com/painel";
    expect(authorizedParties({ appUrl, publishableKey: live })).toEqual([
      "https://app.example.com",
    ]);
  });

  it.each([undefined, "", "app.example.com", "http://app.example.com", "javascript:1"])(
    "stops the accounts in production with %j",
    (appUrl) => {
      expect(() => authorizedParties({ appUrl, publishableKey: live })).toThrow(/APP_URL/);
    },
  );
});

describe("production without APP_URL", () => {
  afterEach(() => vi.unstubAllEnvs());

  it("loads, so public pages open, and refuses only the account pages", async () => {
    vi.stubEnv("APP_URL", "");
    vi.stubEnv("NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY", live);
    // Next.js loads this file on every visit, even to pages it does not handle.
    const { default: proxy } = await import("@/proxy");
    const visit = async () =>
      proxy(new NextRequest("https://app.example.com/painel"), {} as NextFetchEvent);
    await expect(visit()).rejects.toThrow(/APP_URL/);
  });
});

it("tells where to report a flaw, for less than a year", async () => {
  const text = await GET().text();
  expect(text).toMatch(/^Contact: https:\/\//);
  const expires = new Date(/Expires: (.+)/.exec(text)?.[1] ?? "").getTime() - Date.now();
  expect(expires).toBeGreaterThan(0);
  expect(expires).toBeLessThan(365 * 24 * 60 * 60 * 1000);
});

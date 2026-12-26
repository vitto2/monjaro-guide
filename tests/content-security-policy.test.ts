import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { accountPolicy, clerkHostFromKey, publicPolicy } from "@/lib/content-security-policy";
import nextConfig from "../next.config";

const sources = (policy: string, directive: string) =>
  policy
    .split("; ")
    .find((part) => part.startsWith(`${directive} `))
    ?.split(" ")
    .slice(1) ?? [];

const account = accountPolicy({
  nonce: "abc",
  clerkHost: "app.clerk.accounts.dev",
  isDevelopment: false,
});
const open = publicPolicy({ isDevelopment: false });

describe("content security policy", () => {
  it("only runs scripts with the visit's nonce on account pages", () => {
    expect(sources(account, "script-src")).toEqual(["'self'", "'nonce-abc'", "'strict-dynamic'"]);
  });

  it("sends data only to this app and to Clerk", () => {
    expect(sources(open, "connect-src")).toEqual(["'self'"]);
    expect(sources(account, "connect-src")).toEqual([
      "'self'",
      "https://app.clerk.accounts.dev",
      "https://*.protect.clerk.com:*",
    ]);
  });

  it.each([open, account])("never allows eval, framing or plugins in production", (policy) => {
    expect(policy).not.toContain("unsafe-eval");
    expect(sources(policy, "frame-ancestors")).toEqual(["'none'"]);
    expect(sources(policy, "object-src")).toEqual(["'none'"]);
  });
});

describe("clerkHostFromKey", () => {
  const key = (host: string) => `pk_test_${Buffer.from(host).toString("base64")}`;

  it("reads the host", () => {
    expect(clerkHostFromKey(key("app.clerk.accounts.dev$"))).toBe("app.clerk.accounts.dev");
  });

  it.each([undefined, "", "pk_test_replace_me", key("a.dev; script-src *$"), key("nohost$")])(
    "ignores %s",
    (value) => {
      expect(clerkHostFromKey(value)).toBeNull();
    },
  );
});

describe("account routes", () => {
  const routes = readdirSync("src/app/(account)", { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);
  const proxy = readFileSync("src/proxy.ts", "utf8");

  it.each(routes)("/%s gets the strict policy and not the public one", async (route) => {
    expect(proxy).toContain(`"/${route}/:path*"`);

    const rules = (await nextConfig.headers?.()) ?? [];
    const publicRule = rules.find((rule) =>
      rule.headers.some((header) => header.key === "Content-Security-Policy"),
    );
    const matches = new RegExp(`^${publicRule?.source}$`);
    expect(matches.test(`/${route}`)).toBe(false);
    expect(matches.test("/emergencia")).toBe(true);
  });
});

import { networkInterfaces } from "node:os";
import type { NextConfig } from "next";
import { publicPolicy } from "./src/lib/content-security-policy";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  // Using this app already suggests a health condition: other sites do not learn where a visit came from.
  { key: "Referrer-Policy", value: "same-origin" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
  {
    key: "Permissions-Policy",
    value:
      "accelerometer=(), camera=(), display-capture=(), geolocation=(), gyroscope=(), microphone=(), midi=(), payment=(), usb=()",
  },
  // Two years, as OWASP recommends. "preload" is hard to undo, so it waits for the final domain.
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
];

// "next dev" refuses its scripts to any address but localhost, which leaves the sign-in form blank on a phone.
// This allows only the addresses of the computer running it. "next start" ignores this option.
const ownAddresses = Object.values(networkInterfaces())
  .flatMap((addresses) => addresses ?? [])
  .filter((address) => address.family === "IPv4" && !address.internal)
  .map((address) => address.address);

const nextConfig: NextConfig = {
  allowedDevOrigins: ownAddresses,
  poweredByHeader: false,
  // "next dev" prints the arguments of every form sent, and here they are health data.
  logging: { serverFunctions: false },
  // CLAUDE.md already guides coding agents; do not let "next dev" write its own AGENTS.md.
  agentRules: false,
  experimental: { agentUpgrade: false },
  // Turns off the image resizing endpoint: the app does not use it and it is a target for overload attacks.
  images: { unoptimized: true },
  // Clerk reports usage from development by default; no third party gets usage data from this app.
  env: { NEXT_PUBLIC_CLERK_TELEMETRY_DISABLED: "1" },
  async headers() {
    return [
      { source: "/(.*)", headers: securityHeaders },
      {
        // src/proxy.ts sets a stricter policy on the account pages.
        source: "/((?!(?:entrar|cadastro|painel|api|__clerk)(?:/|$)).*)",
        headers: [
          {
            key: "Content-Security-Policy",
            value: publicPolicy({ isDevelopment: process.env.NODE_ENV === "development" }),
          },
        ],
      },
      {
        source: "/sw.js",
        headers: [
          { key: "Content-Type", value: "application/javascript; charset=utf-8" },
          { key: "Cache-Control", value: "no-cache, no-store, must-revalidate" },
        ],
      },
    ];
  },
};

export default nextConfig;

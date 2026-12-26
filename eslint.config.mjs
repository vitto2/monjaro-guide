import clerkNext from "@clerk/eslint-plugin/next";
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";

export default defineConfig([
  ...nextVitals,
  ...nextTypescript,
  prettier,
  {
    // Every page, route handler and server function must check the session itself.
    plugins: { "@clerk/next": clerkNext },
    rules: {
      "@clerk/next/require-auth-protection": [
        "error",
        {
          protected: ["**"],
          public: [
            "src/app",
            "src/app/(public)/**",
            "src/app/(account)/entrar/**",
            "src/app/(account)/cadastro/**",
            "src/app/.well-known/**",
            // Checks Clerk's signature instead of a session.
            "src/app/api/webhooks/clerk/**",
          ],
        },
      ],
    },
  },
  {
    // Only src/server talks to the database; everything else goes through it.
    files: ["src/**/*.{ts,tsx}"],
    ignores: ["src/server/**"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          paths: [
            { name: "pg", message: "Use a function from src/server." },
            { name: "drizzle-orm", message: "Use a function from src/server." },
          ],
          patterns: [
            {
              group: ["drizzle-orm/*", "**/server/db/*", "**/server/db"],
              message: "Use a function from src/server.",
            },
          ],
        },
      ],
    },
  },
  {
    // Health data must never reach logs. Scripts run by hand may print progress.
    files: ["src/**/*.{ts,tsx}"],
    rules: { "no-console": "error" },
  },
  globalIgnores([".next/**", "coverage/**", "drizzle/**", "next-env.d.ts"]),
]);

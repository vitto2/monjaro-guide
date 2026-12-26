import { config } from "dotenv";
import { defineConfig } from "drizzle-kit";

config({ path: [".env.local", ".env"], quiet: true });

export default defineConfig({
  schema: "./src/server/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  strict: true,
  // Migrations need Neon's direct connection, not the pooled one.
  dbCredentials: { url: process.env.DATABASE_URL_UNPOOLED ?? "" },
});

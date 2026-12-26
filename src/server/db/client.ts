import "server-only";
import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { z } from "zod";
import { withVerifiedTls } from "./connection";
import * as schema from "./schema";

// Next.js reloads modules in development; keeping the pool on globalThis avoids leaking connections.
const globalStore = globalThis as { __db?: NodePgDatabase<typeof schema> };

/** Created on first use, so building the app does not need a database. */
export function getDb() {
  if (!globalStore.__db) {
    const url = z.string().min(1).safeParse(process.env.DATABASE_URL);
    if (!url.success) throw new Error("DATABASE_URL is not set. See .env.example.");

    const pool = new Pool({
      connectionString: withVerifiedTls(url.data),
      max: 5,
      // Fail instead of piling up requests when the database is slow or unreachable.
      connectionTimeoutMillis: 10_000,
      query_timeout: 15_000,
    });
    // An idle connection dropped by the server must not crash the process.
    pool.on("error", () => {});
    globalStore.__db = drizzle(pool, { schema });
  }
  return globalStore.__db;
}

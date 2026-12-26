import { config } from "dotenv";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "../src/server/db/schema";
import { seedFictionalPerson } from "./seed-data";
import { assertSeedAllowed } from "./seed-guard";

config({ path: [".env.local", ".env"], quiet: true });

const pool = new Pool({ connectionString: assertSeedAllowed(process.env), max: 1 });
try {
  await drizzle(pool, { schema }).transaction((tx) => seedFictionalPerson(tx));
  console.log("Fictional data created.");
} finally {
  await pool.end();
}

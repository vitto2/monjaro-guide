import { config } from "dotenv";
import { sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { Pool } from "pg";
import { withVerifiedTls } from "../src/server/db/connection";
import { explainDatabaseError, findAddressProblem } from "./database-help";

/*
 * Applies the files in drizzle/. Same history table as "drizzle-kit migrate", which stops
 * without showing the reason when the connection fails.
 */
config({ path: [".env.local", ".env"], quiet: true });

async function main() {
  const url = process.env.DATABASE_URL_UNPOOLED;
  const problem = findAddressProblem(url);
  if (problem) throw new Error(problem);

  const pool = new Pool({
    connectionString: withVerifiedTls(url ?? ""),
    max: 1,
    connectionTimeoutMillis: 15_000,
  });
  try {
    const db = drizzle(pool);
    await migrate(db, { migrationsFolder: "./drizzle" });
    const { rows } = await db.execute<{ total: number }>(
      sql`select count(*)::int as total from information_schema.tables where table_schema = 'public'`,
    );
    console.log(`Banco atualizado. Tabelas do app: ${rows[0]?.total ?? 0}.`);
  } catch (error) {
    throw new Error(explainDatabaseError(error));
  } finally {
    await pool.end();
  }
}

main().catch((error: Error) => {
  console.error(`Não deu certo: ${error.message}`);
  process.exitCode = 1;
});

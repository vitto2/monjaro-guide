import { sql } from "drizzle-orm";
import { withSafeErrors } from "./safe-error";
import type { Database } from "./users";

const STATEMENT_TIMEOUT_MS = 10_000;

/**
 * Runs queries as the restricted "app_user" role, which only sees rows of this person. If a
 * query forgets to filter by user, the database still returns nothing from anyone else.
 *
 * The settings last for this transaction only, so they are safe with Neon's connection pool.
 */
export function asUser<T>(
  db: Database,
  userId: string,
  run: (tx: Database) => Promise<T>,
): Promise<T> {
  return withSafeErrors(() =>
    db.transaction(async (tx) => {
      await tx.execute(sql`
        select
          set_config('app.user_id', ${userId}, true),
          set_config('statement_timeout', ${String(STATEMENT_TIMEOUT_MS)}, true),
          set_config('role', 'app_user', true)
      `);
      return run(tx);
    }),
  );
}

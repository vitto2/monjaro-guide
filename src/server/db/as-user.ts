import { sql } from "drizzle-orm";
import { withSafeErrors } from "./safe-error";
import type { Database } from "./users";

const STATEMENT_TIMEOUT_MS = 10_000;

/**
 * Runs queries as the restricted "app_user" role, which only sees rows of one person. If a
 * query forgets to filter by user, the database still returns nothing from anyone else.
 *
 * The settings last for this transaction only, so they are safe with Neon's connection pool.
 */
function asPerson<T>(
  db: Database,
  setting: "app.user_id" | "app.clerk_user_id",
  value: string,
  run: (tx: Database) => Promise<T>,
): Promise<T> {
  return withSafeErrors(() =>
    db.transaction(async (tx) => {
      await tx.execute(sql`
        select
          set_config(${setting}, ${value}, true),
          set_config('statement_timeout', ${String(STATEMENT_TIMEOUT_MS)}, true),
          set_config('role', 'app_user', true)
      `);
      return run(tx);
    }),
  );
}

export const asUser = <T>(db: Database, userId: string, run: (tx: Database) => Promise<T>) =>
  asPerson(db, "app.user_id", userId, run);

/** Same, when only the Clerk id is known. It reaches the row in "users" and nothing else. */
export const asSignIn = <T>(db: Database, clerkUserId: string, run: (tx: Database) => Promise<T>) =>
  asPerson(db, "app.clerk_user_id", clerkUserId, run);

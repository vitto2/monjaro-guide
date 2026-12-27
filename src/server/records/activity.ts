import { and, count, desc, eq, gte, max, sql } from "drizzle-orm";
import type { AccountEvent } from "@/lib/activity";
import { TIME_ZONE } from "@/lib/dates";
import { accountActivity } from "../db/schema";
import type { Database } from "../db/users";
import { reportSecurityEvent } from "../security-log";

const HOUR_MS = 60 * 60 * 1000;
/** Enough to notice an attack. More lines would only fill the database. */
export const SAME_EVENT_PER_HOUR = 20;
export const ACTIVITY_SHOWN = 20;

/** Applies the 6 months promised in the privacy policy, to every account. */
const forgetOld = (db: Database) => db.execute(sql`select forget_old_activity()`);

/**
 * One line in the server log, which says nothing about the person, and one in the history of
 * the account, which only that person sees in the app.
 */
export async function recordActivity(db: Database, userId: string, event: AccountEvent) {
  reportSecurityEvent(event);
  await forgetOld(db);
  const recent = await db.$count(
    accountActivity,
    and(
      eq(accountActivity.userId, userId),
      eq(accountActivity.event, event),
      gte(accountActivity.createdAt, new Date(Date.now() - HOUR_MS)),
    ),
  );
  if (recent < SAME_EVENT_PER_HOUR) await db.insert(accountActivity).values({ userId, event });
}

/** One line per event and day: a repeated event must not hide the others. */
export async function listActivity(db: Database, userId: string) {
  await forgetOld(db);
  const { event, createdAt } = accountActivity;
  const last = max(createdAt);
  return db
    .select({ event, last: sql<Date>`${last}`.mapWith(createdAt), times: count() })
    .from(accountActivity)
    .where(eq(accountActivity.userId, userId))
    .groupBy(event, sql`(${createdAt} at time zone ${sql.raw(`'${TIME_ZONE}'`)})::date`)
    .orderBy(desc(last))
    .limit(ACTIVITY_SHOWN);
}

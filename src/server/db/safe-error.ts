import { DrizzleQueryError } from "drizzle-orm/errors";

/** What may be logged about a failed query: never the values, which can be health data. */
export class DatabaseError extends Error {
  override name = "DatabaseError";

  constructor(
    readonly code: string,
    readonly constraint?: string,
  ) {
    super(`Database error (code ${code}${constraint ? `, constraint ${constraint}` : ""}).`);
  }
}

type DriverError = { code?: unknown; constraint?: unknown; severity?: unknown };

const isObject = (value: unknown): value is object => typeof value === "object" && value !== null;
const text = (value: unknown) => (typeof value === "string" ? value : undefined);

/**
 * Drizzle puts the query values in the error message, and Postgres puts the rejected row in
 * "detail". Next.js logs uncaught errors, so both are dropped here. Other errors, such as
 * the redirects Next.js throws, go through untouched.
 */
export async function withSafeErrors<T>(run: () => Promise<T>): Promise<T> {
  try {
    return await run();
  } catch (error) {
    const fromQuery = error instanceof DrizzleQueryError;
    const source = (fromQuery ? error.cause : error) as DriverError | undefined;
    if (!fromQuery && !(isObject(source) && "severity" in source)) throw error;
    throw new DatabaseError(text(source?.code) ?? "unknown", text(source?.constraint));
  }
}

/** The seed deletes and recreates rows, so it only runs where someone explicitly allowed it. */
export function assertSeedAllowed(env: Record<string, string | undefined>) {
  if (env.NODE_ENV === "production" || env.VERCEL_ENV === "production") {
    throw new Error("Refusing to seed: this is a production environment.");
  }
  if (env.ALLOW_FICTIONAL_SEED !== "true") {
    throw new Error("Refusing to seed: set ALLOW_FICTIONAL_SEED=true in .env.local first.");
  }
  if (!env.DATABASE_URL_UNPOOLED) {
    throw new Error("Refusing to seed: DATABASE_URL_UNPOOLED is not set.");
  }
  return env.DATABASE_URL_UNPOOLED;
}

/**
 * The only address whose sessions are accepted, so a session taken from another site on the same
 * domain is refused. Optional while testing; with production keys the app does not open accounts
 * without it.
 */
export function authorizedParties(env: {
  appUrl: string | undefined;
  publishableKey: string | undefined;
}): string[] | undefined {
  const isLive = env.publishableKey?.startsWith("pk_live_") ?? false;
  if (!env.appUrl) {
    if (isLive) throw new Error("APP_URL is required with production keys. See .env.example.");
    return undefined;
  }
  const url = URL.canParse(env.appUrl) ? new URL(env.appUrl) : null;
  if (!url || !(url.protocol === "https:" || (!isLive && url.protocol === "http:")))
    throw new Error("APP_URL must be a full address starting with https://. See .env.example.");
  return [url.origin];
}

import type { AccountEvent } from "@/lib/activity";

/**
 * What happened, never to whom or with what data. The hosting can raise an alert when one of
 * these lines repeats. The list is closed so nobody adds a free text with personal data.
 */
type SecurityEvent = AccountEvent | "webhook_rejected" | "sign_in_not_closed" | "account_deleted";

export function reportSecurityEvent(event: SecurityEvent) {
  // The only log written by the app; everything else is refused by the linter.
  // eslint-disable-next-line no-console
  console.warn(JSON.stringify({ type: "security", event }));
}

/**
 * What happened, never to whom or with what data. The hosting can raise an alert when one of
 * these lines repeats. The list is closed so nobody adds a free text with personal data.
 */
type SecurityEvent =
  | "hourly_limit_reached"
  | "webhook_rejected"
  | "sign_in_not_closed"
  /** Someone tried to change a record that is not theirs, or that no longer exists. */
  | "unknown_record_refused"
  | "recent_sign_in_required"
  | "data_exported"
  | "health_records_erased"
  | "account_deleted";

export function reportSecurityEvent(event: SecurityEvent) {
  // The only log written by the app; everything else is refused by the linter.
  // eslint-disable-next-line no-console
  console.warn(JSON.stringify({ type: "security", event }));
}

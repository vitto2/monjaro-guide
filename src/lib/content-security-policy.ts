/*
 * Content Security Policy: the list of what the browser may load. If an attacker manages to
 * inject something in a page, the browser refuses to run it or to send data elsewhere.
 */

type Directives = Record<string, readonly string[]>;

const SHARED: Directives = {
  "default-src": ["'self'"],
  "base-uri": ["'self'"],
  "form-action": ["'self'"],
  "frame-ancestors": ["'none'"],
  "object-src": ["'none'"],
  "font-src": ["'self'"],
  "manifest-src": ["'self'"],
};

const serialize = (directives: Directives) =>
  Object.entries(directives)
    .map(([name, sources]) => `${name} ${sources.join(" ")}`)
    .join("; ");

// React needs eval in development only.
const evalInDevelopment = (isDevelopment: boolean) => (isDevelopment ? ["'unsafe-eval'"] : []);

/**
 * Public pages are built ahead of time, so they cannot carry a per-visit nonce and their inline
 * scripts must be allowed. They show no personal data and accept no input, and nothing outside
 * this site can be loaded or contacted.
 */
export function publicPolicy({ isDevelopment }: { isDevelopment: boolean }) {
  return serialize({
    ...SHARED,
    "script-src": ["'self'", "'unsafe-inline'", ...evalInDevelopment(isDevelopment)],
    "style-src": ["'self'", "'unsafe-inline'"],
    "img-src": ["'self'"],
    "connect-src": ["'self'"],
    "frame-src": ["'none'"],
    "worker-src": ["'self'"],
  });
}

/**
 * Account pages: only scripts with this visit's nonce run, plus the ones they load. The other
 * sources are the ones Clerk documents, without the payment, maps and telemetry hosts that its
 * automatic policy also allows: https://clerk.com/docs/guides/secure/best-practices/csp-headers
 */
export function accountPolicy({
  nonce,
  clerkHost,
  isDevelopment,
}: {
  nonce: string;
  clerkHost: string | null;
  isDevelopment: boolean;
}) {
  const clerk = clerkHost ? [`https://${clerkHost}`] : [];
  return serialize({
    ...SHARED,
    "script-src": [
      "'self'",
      `'nonce-${nonce}'`,
      "'strict-dynamic'",
      ...evalInDevelopment(isDevelopment),
    ],
    // Clerk writes its styles while the page runs.
    "style-src": ["'self'", "'unsafe-inline'"],
    // "data:" is for the small patterns Clerk draws; images cannot run code.
    "img-src": ["'self'", "data:", "https://img.clerk.com"],
    "connect-src": ["'self'", ...clerk, "https://*.protect.clerk.com:*"],
    "frame-src": ["https://challenges.cloudflare.com", "https://*.protect.clerk.com"],
    "worker-src": ["'self'", "blob:"],
  });
}

/** The publishable key is "pk_test_" or "pk_live_" plus the Clerk host in base64, ending in "$". */
export function clerkHostFromKey(publishableKey: string | undefined): string | null {
  const encoded = publishableKey?.match(/^pk_(?:test|live)_([\w+/=-]+)$/)?.[1];
  if (!encoded) return null;
  const host = Buffer.from(encoded, "base64").toString("utf8").replace(/\$$/, "");
  // Anything else could add directives of its own to the policy.
  return /^[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(host) ? host : null;
}

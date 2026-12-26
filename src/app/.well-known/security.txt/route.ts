import { SECURITY_CONTACT } from "@/config/app";

/** Where to report a flaw (RFC 9116). Built with the app, so the expiry moves with each release. */
export const dynamic = "force-static";

const VALID_FOR_MS = 300 * 24 * 60 * 60 * 1000;

export function GET() {
  const lines = [
    `Contact: ${SECURITY_CONTACT}`,
    `Expires: ${new Date(Date.now() + VALID_FOR_MS).toISOString()}`,
    "Preferred-Languages: pt, en",
  ];
  return new Response(`${lines.join("\n")}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

import { verifyWebhook } from "@clerk/nextjs/webhooks";
import type { NextRequest } from "next/server";
import { eraseClosedSignIn } from "@/server/auth/closed-sign-in";
import { reportSecurityEvent } from "@/server/security-log";

/** Far above what Clerk sends about one person. */
const MAX_BYTES = 64 * 1024;
const answer = (status: number) => new Response(null, { status });

/**
 * Clerk calls this when an account is deleted there, so no health record stays without an owner.
 * There is no session: the signature is the proof, and without the secret everything is refused.
 */
export async function POST(request: NextRequest) {
  // The body is read before the signature can be checked, so its size is limited first.
  const size = Number(request.headers.get("content-length") ?? Number.NaN);
  if (!(size <= MAX_BYTES)) return answer(413);

  let event: Awaited<ReturnType<typeof verifyWebhook>>;
  try {
    event = await verifyWebhook(request);
  } catch {
    reportSecurityEvent("webhook_rejected");
    return answer(400);
  }
  // If the database fails, the error becomes a 500 and Clerk sends the message again.
  if (event.type === "user.deleted" && event.data.id) await eraseClosedSignIn(event.data.id);
  return answer(204);
}

import { clerkMiddleware } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { ROUTES } from "./config/app";
import { authorizedParties } from "./lib/app-origin";
import { accountPolicy, clerkHostFromKey } from "./lib/content-security-policy";

/*
 * Prepares the Clerk session and the security policy of the account pages. It does not protect
 * anything: each page and server function calls auth.protect() or requireCurrentUser() itself.
 *
 * Public pages are left out so they keep working if Clerk is down. A private route missing
 * from this list fails closed, because auth() throws when the session was not prepared.
 */
export default clerkMiddleware(
  (_auth, request) => {
    const nonce = Buffer.from(crypto.getRandomValues(new Uint8Array(16))).toString("base64");
    const policy = accountPolicy({
      nonce,
      clerkHost: clerkHostFromKey(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY),
      isDevelopment: process.env.NODE_ENV === "development",
    });

    // Next.js and Clerk read the nonce from the request to put it on their own scripts.
    const headers = new Headers(request.headers);
    headers.set("x-nonce", nonce);
    headers.set("Content-Security-Policy", policy);

    const response = NextResponse.next({ request: { headers } });
    response.headers.set("Content-Security-Policy", policy);
    return response;
  },
  // Read on each visit to an account page. If it ran when this file loads, a missing APP_URL would
  // take the whole site down, and /emergencia must always open.
  () => ({
    // Without these, signed-out visitors go to a sign-in page on Clerk's own site.
    signInUrl: ROUTES.signIn,
    signUpUrl: ROUTES.signUp,
    authorizedParties: authorizedParties({
      appUrl: process.env.APP_URL,
      publishableKey: process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY,
    }),
  }),
);

export const config = {
  matcher: [
    "/entrar/:path*",
    "/cadastro/:path*",
    "/painel/:path*",
    "/api/:path*",
    "/__clerk/:path*",
  ],
};

import { clerkMiddleware } from "@clerk/nextjs/server";

/*
 * Only prepares the Clerk session. It does not protect anything: each page and server
 * function calls auth.protect() or requireCurrentUser() itself.
 *
 * Public pages are left out so they keep working if Clerk is down. A private route missing
 * from this list fails closed, because auth() throws when the session was not prepared.
 */
export default clerkMiddleware();

export const config = {
  matcher: [
    "/entrar/:path*",
    "/cadastro/:path*",
    "/painel/:path*",
    "/api/:path*",
    "/__clerk/:path*",
  ],
};

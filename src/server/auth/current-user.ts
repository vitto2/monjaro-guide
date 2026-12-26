import "server-only";
import { auth } from "@clerk/nextjs/server";
import { cache } from "react";
import { getDb } from "../db/client";
import { ensureUser } from "../db/users";

/**
 * The only way to learn whose data is being read. The id comes from the verified session;
 * no caller can pass one in. Signed-out visitors are sent to the sign-in page.
 */
export const requireCurrentUser = cache(async () => {
  const { userId } = await auth.protect();
  return ensureUser(getDb(), userId);
});

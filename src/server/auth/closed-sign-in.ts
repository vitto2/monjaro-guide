import "server-only";
import { asSignIn } from "../db/as-user";
import { getDb } from "../db/client";
import { deleteUserBySignIn } from "../db/users";

/** Erases everything about a person whose sign-in no longer exists. Only for verified messages from Clerk. */
export const eraseClosedSignIn = (clerkUserId: string) =>
  asSignIn(getDb(), clerkUserId, (tx) => deleteUserBySignIn(tx, clerkUserId));

import "server-only";
import { auth, clerkClient } from "@clerk/nextjs/server";
import { cookies } from "next/headers";
import type { SignInData } from "../records/personal-data";

const toDate = (time: number | null) => (time === null ? null : new Date(time));

/** What Clerk keeps about the person who is signed in. */
export async function getSignInData(): Promise<SignInData> {
  const { userId } = await auth.protect();
  const user = await (await clerkClient()).users.getUser(userId);
  return {
    emails: user.emailAddresses.map(({ emailAddress }) => emailAddress),
    createdAt: toDate(user.createdAt),
    lastSignInAt: toDate(user.lastSignInAt),
  };
}

/** Closes the account of the person who is signed in, on every device. */
export async function deleteSignInAccount() {
  const { userId } = await auth.protect();
  await (await clerkClient()).users.deleteUser(userId);
  // The session token is valid for up to one minute more. Without it here, this browser cannot
  // open a page that would create an empty account again.
  const store = await cookies();
  for (const { name } of store.getAll())
    if (/^__(session|client_uat|refresh)(_|$)/.test(name)) store.delete(name);
}

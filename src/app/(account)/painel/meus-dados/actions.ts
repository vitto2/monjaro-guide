"use server";

import { auth, reverificationError } from "@clerk/nextjs/server";
import { withCurrentUser } from "@/server/auth/current-user";
import { deleteSignInAccount, getSignInData } from "@/server/auth/sign-in-account";
import { reportSecurityEvent } from "@/server/security-log";
import { eraseAccount, eraseHealthData, exportPersonalData } from "@/server/records/personal-data";

/*
 * These work without the health data consent, because the person keeps these rights after
 * withdrawing it. Each one needs a sign-in confirmed in the last 10 minutes, so a phone left
 * unlocked or a stolen session is not enough to copy or erase everything.
 */
const RECENT = "strict";

function askForSignIn() {
  reportSecurityEvent("recent_sign_in_required");
  return reverificationError(RECENT);
}

export async function downloadMyData() {
  const { has } = await auth.protect();
  if (!has({ reverification: RECENT })) return askForSignIn();
  const signIn = await getSignInData();
  const data = await withCurrentUser((tx, userId) => exportPersonalData(tx, userId, signIn));
  reportSecurityEvent("data_exported");
  return { file: JSON.stringify(data, null, 2) };
}

export async function eraseMyRecords() {
  const { has } = await auth.protect();
  if (!has({ reverification: RECENT })) return askForSignIn();
  await withCurrentUser(eraseHealthData);
  reportSecurityEvent("health_records_erased");
  return { erased: true };
}

/** Health data goes first: if closing the sign-in fails, nothing sensitive is left behind. */
export async function deleteMyAccount() {
  const { has } = await auth.protect();
  if (!has({ reverification: RECENT })) return askForSignIn();
  await withCurrentUser(eraseAccount);
  reportSecurityEvent("account_deleted");
  try {
    await deleteSignInAccount();
  } catch {
    reportSecurityEvent("sign_in_not_closed");
    return { closed: false };
  }
  return { closed: true };
}

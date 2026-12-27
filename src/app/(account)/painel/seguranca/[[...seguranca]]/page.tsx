import { UserProfile } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { KeyRound } from "lucide-react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { ROUTES } from "@/config/app";
import { AccountActivity } from "./account-activity";

export const metadata: Metadata = { title: "Login e segurança" };

const hidden = { display: "none" };

/**
 * Clerk's own screen: e-mail, password, open sessions and, when it is on in Clerk's panel, the
 * second step. Works without the health data consent. The app never sees any of these values.
 */
export default async function SignInSecurityPage() {
  await auth.protect();
  return (
    <div className="flex flex-col gap-10">
      <PageHeader title="Login e segurança" icon={KeyRound}>
        <p className="max-w-[60ch] text-pretty">
          Troque o e-mail, veja em quais aparelhos sua conta está aberta e encerre os que você não
          reconhece.
        </p>
      </PageHeader>
      <UserProfile
        routing="path"
        path={ROUTES.security}
        appearance={{
          elements: {
            rootBox: { width: "100%" },
            cardBox: { width: "100%", maxWidth: "100%" },
            // Side by side, long labels were cut on wide screens. Clerk puts the title last in the
            // markup, so the reversed column keeps it on top.
            profileSection: { flexDirection: "column-reverse", gap: "0.75rem" },
            profileSectionHeader: { width: "100%" },
            profileSectionContent: { width: "100%" },
            // A name and a photo would be more data than the app needs.
            profileSection__profile: hidden,
            // Deleting is in "Meus dados", which also erases the health records.
            profileSection__danger: hidden,
          },
        }}
      />
      <AccountActivity />
    </div>
  );
}

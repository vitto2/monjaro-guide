import { ptBR } from "@clerk/localizations";
import { ClerkProvider } from "@clerk/nextjs";
import type { ReactNode } from "react";
import { RecordsNav } from "@/components/records-nav";
import { SiteShell } from "@/components/site-shell";
import { ROUTES } from "@/config/app";

// Rendered per request and never cached: these pages depend on who is signed in.
export const dynamic = "force-dynamic";

export default function AccountLayout({ children }: { children: ReactNode }) {
  return (
    <ClerkProvider
      // Lets Clerk read the nonce that src/proxy.ts creates for each visit.
      dynamic
      localization={ptBR}
      telemetry={false}
      signInUrl={ROUTES.signIn}
      signUpUrl={ROUTES.signUp}
      signInFallbackRedirectUrl={ROUTES.dashboard}
      signUpFallbackRedirectUrl={ROUTES.dashboard}
      afterSignOutUrl={ROUTES.home}
      appearance={{
        variables: {
          colorPrimary: "#0e5a6d",
          colorForeground: "#1b2a38",
          colorMutedForeground: "#4c5c6a",
          colorDanger: "#b3261e",
          borderRadius: "0.5rem",
          fontFamily: "inherit",
        },
      }}
    >
      <SiteShell nav={<RecordsNav />}>{children}</SiteShell>
    </ClerkProvider>
  );
}

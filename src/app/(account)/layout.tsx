import { ptBR } from "@clerk/localizations";
import { ClerkProvider } from "@clerk/nextjs";
import type { CSSProperties, ReactNode } from "react";
import { RecordsNav } from "@/components/records-nav";
import { SiteShell } from "@/components/site-shell";
import { ROUTES } from "@/config/app";
import { toLocalDate, weekdayOf } from "@/lib/dates";

// Rendered per request and never cached: these pages depend on who is signed in.
export const dynamic = "force-dynamic";

export default function AccountLayout({ children }: { children: ReactNode }) {
  const today = { "--today": `var(--color-day-${weekdayOf(toLocalDate(new Date()))})` };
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
          colorPrimary: "#00596b",
          colorForeground: "#10313b",
          colorMutedForeground: "#45606a",
          colorDanger: "#b3261e",
          colorBorder: "#6a838c",
          fontSize: "1rem",
          borderRadius: "0.9rem",
          fontFamily: "inherit",
        },
      }}
    >
      {/* "contents" keeps the page layout as if this element did not exist. */}
      <div style={today as CSSProperties} className="contents">
        <SiteShell nav={<RecordsNav />}>{children}</SiteShell>
      </div>
    </ClerkProvider>
  );
}

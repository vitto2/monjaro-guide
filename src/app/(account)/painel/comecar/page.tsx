import { SignOutButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { HeartHandshake } from "lucide-react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { buttonClass } from "@/components/button-link";
import { ConsentText } from "@/components/consent-text";
import { PageHeader } from "@/components/page-header";
import { ROUTES } from "@/config/app";
import { HEALTH_CONSENT } from "@/content/legal/consent";
import { withCurrentUser } from "@/server/auth/current-user";
import { getActiveConsent, getEdMode, wasConsentWithdrawn } from "@/server/records/consent";
import { OnboardingForm } from "./onboarding-form";

export const metadata: Metadata = { title: "Antes de começar" };

export default async function OnboardingPage() {
  await auth.protect();
  const { consent, withdrawn, edMode } = await withCurrentUser(async (tx, userId) => ({
    consent: await getActiveConsent(tx, userId),
    withdrawn: await wasConsentWithdrawn(tx, userId),
    edMode: await getEdMode(tx, userId),
  }));
  if (consent) redirect(ROUTES.dashboard);

  return (
    <div className="flex flex-col gap-8">
      <PageHeader title="Antes de começar" icon={HeartHandshake}>
        <p className="font-semibold">Passo 1 de 2: sua autorização</p>
      </PageHeader>
      <div className="flex flex-col gap-3">
        {withdrawn && (
          <p className="max-w-[60ch] text-pretty">
            Sua autorização foi retirada. O app não registra nem mostra seus dados de saúde, e o que
            já estava guardado volta a aparecer se você autorizar de novo.
          </p>
        )}
        <p className="max-w-[60ch] text-pretty">
          Seu tratamento e suas aplicações são dados de saúde. O app só guarda esses registros com a
          sua autorização.
        </p>
      </div>
      <ConsentText />
      <OnboardingForm consentLabel={HEALTH_CONSENT.label} edMode={edMode} />
      <div className="flex flex-col items-start gap-3 border-t border-border pt-6">
        <p className="max-w-[60ch] text-pretty text-muted">
          Se preferir não autorizar, nenhum dado de saúde é guardado. A página de emergência
          continua aberta para você, sem conta.
        </p>
        <SignOutButton>
          <button type="button" className={buttonClass("secondary")}>
            Não autorizar e sair
          </button>
        </SignOutButton>
      </div>
    </div>
  );
}

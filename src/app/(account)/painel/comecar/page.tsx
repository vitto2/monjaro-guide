import { SignOutButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { buttonClass } from "@/components/button-link";
import { ConsentText } from "@/components/consent-text";
import { PageHeader } from "@/components/page-header";
import { Tour } from "@/components/tour";
import { ROUTES } from "@/config/app";
import { HEALTH_CONSENT } from "@/content/legal/consent";
import { withCurrentUser } from "@/server/auth/current-user";
import { getActiveConsent, getEdMode, getPastConsent } from "@/server/records/consent";
import { OnboardingForm } from "./onboarding-form";

export const metadata: Metadata = { title: "Antes de começar" };

/** First access: the presentation, and then the consent. Who has been here before goes straight to it. */
export default async function OnboardingPage({ searchParams }: PageProps<"/painel/comecar">) {
  await auth.protect();
  const { consent, past, edMode } = await withCurrentUser(async (tx, userId) => ({
    consent: await getActiveConsent(tx, userId),
    past: await getPastConsent(tx, userId),
    edMode: await getEdMode(tx, userId),
  }));
  if (consent) redirect(ROUTES.dashboard);
  const { etapa, excluido } = await searchParams;
  if (past === "none" && etapa !== "autorizacao")
    return (
      <div>
        <Tour done={{ href: ROUTES.consent, label: "Começar" }} />
      </div>
    );

  return (
    <div className="flex flex-col gap-8">
      <PageHeader title="Antes de começar">
        <p className="font-semibold">Passo 1 de 2: sua autorização</p>
      </PageHeader>
      <div className="flex flex-col gap-3">
        {past === "outdated" && (
          <p className="max-w-[60ch] text-pretty">
            O texto da autorização mudou desde a última vez. Leia e autorize de novo para continuar.
          </p>
        )}
        {past === "withdrawn" && (
          <p role={excluido ? "status" : undefined} className="max-w-[60ch] text-pretty">
            {excluido
              ? "Seus registros de saúde foram excluídos, e a autorização foi retirada. Sua conta continua aberta."
              : "Sua autorização foi retirada. O app não registra nem mostra seus dados de saúde. O que você não excluiu volta a aparecer se autorizar de novo."}
          </p>
        )}
        <p className="max-w-[60ch] text-pretty">
          Seu tratamento e suas aplicações são dados de saúde. O app só guarda esses registros com a
          sua autorização.
        </p>
        <p className="max-w-[60ch] text-pretty">
          Antes de decidir, você pode ler a{" "}
          <a href={ROUTES.privacy} className="text-primary underline underline-offset-4">
            Política de privacidade
          </a>{" "}
          e os{" "}
          <a href={ROUTES.terms} className="text-primary underline underline-offset-4">
            Termos de uso
          </a>
          .
        </p>
      </div>
      <ConsentText />
      <OnboardingForm
        consentLabel={HEALTH_CONSENT.label}
        transferLabel={HEALTH_CONSENT.transfer.label}
        termsLabel={HEALTH_CONSENT.terms.label}
        edMode={edMode}
      />
      <div className="flex flex-col items-start gap-3 border-t border-border pt-6">
        <p className="max-w-[60ch] text-pretty text-muted">
          Se preferir não autorizar, nenhum dado de saúde é guardado. A página de emergência
          continua aberta para você, sem conta.
        </p>
        <a
          href={ROUTES.myData}
          className="inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4"
        >
          Baixar ou excluir meus dados
        </a>
        <SignOutButton>
          <button type="button" className={buttonClass("secondary")}>
            Não autorizar e sair
          </button>
        </SignOutButton>
      </div>
    </div>
  );
}

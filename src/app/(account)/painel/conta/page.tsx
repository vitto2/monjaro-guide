import { SignOutButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import type { Metadata } from "next";
import Link from "next/link";
import { buttonClass } from "@/components/button-link";
import { ConfirmAction } from "@/components/confirm-action";
import { ConsentText } from "@/components/consent-text";
import { ROUTES } from "@/config/app";
import { formatDate, toLocalDate } from "@/lib/dates";
import { withHealthConsent } from "@/server/auth/health-access";
import { getActiveConsent, getEdMode } from "@/server/records/consent";
import { switchEdMode, withdrawConsent } from "./actions";

export const metadata: Metadata = { title: "Conta" };

const linkClass =
  "inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4";

export default async function AccountPage() {
  await auth.protect();
  const { consent, edMode } = await withHealthConsent(async (tx, userId) => ({
    consent: await getActiveConsent(tx, userId),
    edMode: await getEdMode(tx, userId),
  }));

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col items-start gap-2">
        <h1 className="text-title font-bold">Conta</h1>
        <Link href={ROUTES.treatment} className={linkClass}>
          Ver ou corrigir o tratamento
        </Link>
      </div>

      <section className="flex flex-col items-start gap-3">
        <h2 className="text-section font-bold">Modo ED</h2>
        <p>
          Agora está <strong>{edMode ? "ligado" : "desligado"}</strong>.
        </p>
        <p className="max-w-[60ch] text-pretty">
          Para quem tem ou já teve um transtorno alimentar, ou prefere não ver certos números.
          Esconde peso, números de proteína e sequências de dias em todo o app.
        </p>
        <form action={switchEdMode.bind(null, !edMode)}>
          <button type="submit" className={buttonClass("secondary")}>
            {edMode ? "Desligar Modo ED" : "Ligar Modo ED"}
          </button>
        </form>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-section font-bold">Autorização para dados de saúde</h2>
        {consent && <p>Dada em {formatDate(toLocalDate(consent.grantedAt))}.</p>}
        <details>
          <summary className={`${linkClass} cursor-pointer`}>Ler o texto que você aceitou</summary>
          <div className="mt-3">
            <ConsentText />
          </div>
        </details>
        <ConfirmAction
          action={withdrawConsent}
          summary="Retirar a autorização"
          confirmLabel="Retirar autorização"
        >
          O app para de registrar e de mostrar seus dados de saúde. Eles continuam guardados, porque
          excluir pelo app ainda não está disponível. Você pode autorizar de novo quando quiser.
        </ConfirmAction>
      </section>

      <SignOutButton>
        <button type="button" className={buttonClass("secondary")}>
          Sair da conta
        </button>
      </SignOutButton>
    </div>
  );
}

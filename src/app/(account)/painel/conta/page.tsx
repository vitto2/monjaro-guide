import { SignOutButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { CirclePlay, ClipboardPenLine, FolderDown, KeyRound, LogOut } from "lucide-react";
import type { Metadata } from "next";
import { buttonClass } from "@/components/button-link";
import { ConfirmAction } from "@/components/confirm-action";
import { ConsentText } from "@/components/consent-text";
import { Disclosure } from "@/components/disclosure";
import { LinkList } from "@/components/link-list";
import { PageHeader } from "@/components/page-header";
import { ROUTES } from "@/config/app";
import { formatDate, toLocalDate } from "@/lib/dates";
import { withHealthConsent } from "@/server/auth/health-access";
import { getActiveConsent, getEdMode } from "@/server/records/consent";
import { switchEdMode, withdrawConsent } from "./actions";

export const metadata: Metadata = { title: "Conta" };

export default async function AccountPage() {
  await auth.protect();
  const { consent, edMode } = await withHealthConsent(async (tx, userId) => ({
    consent: await getActiveConsent(tx, userId),
    edMode: await getEdMode(tx, userId),
  }));

  return (
    <div className="flex flex-col gap-10">
      <PageHeader title="Conta" />
      <LinkList
        items={[
          {
            href: ROUTES.treatment,
            icon: ClipboardPenLine,
            title: "Tratamento",
            note: "Medicamento, início e doses da receita",
          },
          {
            href: ROUTES.myData,
            icon: FolderDown,
            title: "Meus dados",
            note: "Baixar uma cópia ou excluir",
          },
          {
            href: ROUTES.security,
            icon: KeyRound,
            title: "Login e segurança",
            note: "E-mail, aparelhos conectados e proteção da conta",
          },
          {
            href: ROUTES.tour,
            icon: CirclePlay,
            title: "Como o app funciona",
            note: "A apresentação do primeiro acesso",
          },
        ]}
      />

      <section className="flex flex-col items-start gap-3 border-b border-border pb-10">
        <h2 className="text-section font-semibold">Modo ED</h2>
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

      <section className="flex flex-col gap-3 border-b border-border pb-10">
        <h2 className="text-section font-semibold">Autorização para dados de saúde</h2>
        {consent && <p>Dada em {formatDate(toLocalDate(consent.grantedAt))}.</p>}
        <Disclosure summary="Ler o texto que você aceitou">
          <ConsentText />
        </Disclosure>
        <ConfirmAction
          action={withdrawConsent}
          summary="Retirar a autorização"
          confirmLabel="Retirar autorização"
        >
          Vale para as duas: guardar seus dados de saúde e o acesso de fora do Brasil. O app para de
          registrar e de mostrar esses dados. Eles ficam guardados até você excluir em Meus dados.
          Você pode autorizar de novo quando quiser.
        </ConfirmAction>
      </section>

      <SignOutButton>
        <button type="button" className={buttonClass("secondary")}>
          <LogOut aria-hidden="true" className="size-5 shrink-0" />
          Sair da conta
        </button>
      </SignOutButton>
    </div>
  );
}

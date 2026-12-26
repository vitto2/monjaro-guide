import { CircleCheck } from "lucide-react";
import type { Metadata } from "next";
import { ButtonLink } from "@/components/button-link";
import { PageHeader } from "@/components/page-header";
import { ROUTES } from "@/config/app";
import { operator } from "@/config/operator";
import { Filled } from "@/components/legal-document";

export const metadata: Metadata = { title: "Conta excluída", robots: { index: false } };

export default function AccountDeletedPage() {
  return (
    <div className="flex flex-col items-start gap-6">
      <div className="w-full">
        <PageHeader title="Sua conta foi excluída" icon={CircleCheck} />
      </div>
      <p className="max-w-[60ch] text-pretty">
        Seus registros e o seu login foram apagados. O histórico de recuperação do banco de dados
        ainda guarda uma cópia por um período curto, e depois ela some sozinha. Prazo:{" "}
        <Filled>{operator("databaseHistory")}</Filled>.
      </p>
      <p className="max-w-[60ch] text-pretty">
        A página de emergência continua aberta para você, sem conta.
      </p>
      <ButtonLink href={ROUTES.home} variant="secondary">
        Ir para o início
      </ButtonLink>
    </div>
  );
}

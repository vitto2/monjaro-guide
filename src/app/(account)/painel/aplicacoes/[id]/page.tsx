import { auth } from "@clerk/nextjs/server";
import { Pencil } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ConfirmAction } from "@/components/confirm-action";
import { PageHeader } from "@/components/page-header";
import { toLocalDateTime } from "@/lib/dates";
import { doseToInput, recordIdSchema } from "@/lib/records";
import { withTreatment } from "@/server/auth/health-access";
import { getInjection } from "@/server/records/injections";
import { reportSecurityEvent } from "@/server/security-log";
import { editInjection, removeInjection } from "../actions";
import { InjectionForm } from "../injection-form";

export const metadata: Metadata = { title: "Corrigir aplicação" };

export default async function EditInjectionPage({ params }: PageProps<"/painel/aplicacoes/[id]">) {
  await auth.protect();
  const id = recordIdSchema.safeParse((await params).id);
  if (!id.success) notFound();
  const injection = await withTreatment((tx, userId) => getInjection(tx, userId, id.data));
  if (!injection) {
    reportSecurityEvent("unknown_record_refused");
    notFound();
  }

  return (
    <div className="flex flex-col gap-8">
      <PageHeader title="Corrigir aplicação" icon={Pencil} />
      <InjectionForm
        action={editInjection.bind(null, injection.id)}
        submitLabel="Salvar correção"
        now={toLocalDateTime(new Date())}
        defaults={{
          injectedAt: toLocalDateTime(injection.injectedAt),
          doseMg: doseToInput(injection.doseMg),
          site: injection.site,
          notes: injection.notes ?? "",
        }}
      />
      <ConfirmAction
        action={removeInjection.bind(null, injection.id)}
        summary="Apagar esta aplicação"
        confirmLabel="Apagar aplicação"
      >
        O registro some do seu histórico e isso não pode ser desfeito.
      </ConfirmAction>
    </div>
  );
}

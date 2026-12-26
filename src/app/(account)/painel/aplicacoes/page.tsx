import { auth } from "@clerk/nextjs/server";
import type { Metadata } from "next";
import Link from "next/link";
import { buttonClass } from "@/components/button-link";
import { SavedNotice } from "@/components/saved-notice";
import { ROUTES } from "@/config/app";
import { formatDateTime } from "@/lib/dates";
import { formatDose, labelOf, SITES } from "@/lib/records";
import { withTreatment } from "@/server/auth/health-access";
import { listInjections } from "@/server/records/injections";

export const metadata: Metadata = { title: "Aplicações" };

export default async function InjectionsPage({ searchParams }: PageProps<"/painel/aplicacoes">) {
  await auth.protect();
  const injections = await withTreatment(listInjections);

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-title font-bold">Aplicações</h1>
      <SavedNotice show={(await searchParams).salvo === "1"} />
      <Link href={ROUTES.newInjection} className={buttonClass("primary")}>
        Registrar aplicação
      </Link>
      {injections.length === 0 ? (
        <p>Nenhuma aplicação registrada ainda.</p>
      ) : (
        <ul className="divide-y divide-border">
          {injections.map((injection) => {
            const when = formatDateTime(injection.injectedAt);
            return (
              <li key={injection.id} className="flex items-start justify-between gap-4 py-4">
                <div className="min-w-0">
                  <p className="font-semibold first-letter:uppercase">{when}</p>
                  <p>
                    {labelOf(SITES, injection.site)}, {formatDose(injection.doseMg)}
                  </p>
                  {injection.notes && (
                    <p className="mt-1 max-w-[60ch] break-words whitespace-pre-line text-muted">
                      {injection.notes}
                    </p>
                  )}
                </div>
                <Link
                  href={`${ROUTES.injections}/${injection.id}`}
                  aria-label={`Corrigir aplicação de ${when}`}
                  className="inline-flex min-h-11 shrink-0 items-center font-semibold text-primary underline underline-offset-4"
                >
                  Corrigir
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

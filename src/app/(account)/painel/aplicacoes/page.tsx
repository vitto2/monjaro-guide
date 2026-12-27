import { auth } from "@clerk/nextjs/server";
import { Plus } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { buttonClass } from "@/components/button-link";
import { SitePicture } from "@/components/illustrations";
import { PageHeader } from "@/components/page-header";
import { SavedNotice } from "@/components/saved-notice";
import { ROUTES } from "@/config/app";
import {
  formatDateTime,
  formatMonth,
  formatShortWeekday,
  formatTime,
  toLocalDate,
} from "@/lib/dates";
import { formatDose, labelOf, SITES } from "@/lib/records";
import { withTreatment } from "@/server/auth/health-access";
import { listInjections } from "@/server/records/injections";

export const metadata: Metadata = { title: "Histórico" };

export default async function InjectionsPage({ searchParams }: PageProps<"/painel/aplicacoes">) {
  await auth.protect();
  const injections = await withTreatment(listInjections);
  const monthOf = (instant: Date) => toLocalDate(instant).slice(0, 7);
  const months = [...new Set(injections.map(({ injectedAt }) => monthOf(injectedAt)))];

  return (
    <div className="flex flex-col gap-8">
      <PageHeader title="Suas aplicações" />
      <SavedNotice show={(await searchParams).salvo === "1"} />
      {injections.length === 0 && (
        <div className="flex flex-col items-center gap-5 py-6 text-center">
          <SitePicture site="abdomen" className="h-40" />
          <p>Nenhuma aplicação registrada ainda.</p>
          <Link href={ROUTES.newInjection} className={buttonClass("primary")}>
            <Plus aria-hidden="true" strokeWidth={2.25} className="size-5 shrink-0" />
            Registrar aplicação
          </Link>
        </div>
      )}
      {months.map((month) => (
        <section key={month} className="flex flex-col gap-3">
          <h2 className="text-section font-semibold first-letter:uppercase">
            {formatMonth(`${month}-01`)}
          </h2>
          <ul data-stagger className="divide-y divide-border card">
            {injections
              .filter(({ injectedAt }) => monthOf(injectedAt) === month)
              .map((injection) => {
                const date = toLocalDate(injection.injectedAt);
                return (
                  <li
                    key={injection.id}
                    className="@container flex flex-wrap items-start gap-4 px-5 py-4"
                  >
                    <span className="flex w-16 shrink-0 flex-col gap-1 py-1 font-display leading-none">
                      <span className="text-[2.5rem] leading-none tracking-[-0.05em] tabular-nums">
                        {date.slice(8)}
                      </span>
                      <span className="text-sm text-muted">{formatShortWeekday(date)}</span>
                    </span>
                    <div className="min-w-0 flex-1 basis-28 py-1">
                      <p className="font-display text-lg leading-tight font-semibold">
                        {labelOf(SITES, injection.site)}
                      </p>
                      <p>
                        {formatDose(injection.doseMg)}, às {formatTime(injection.injectedAt)}
                      </p>
                      {injection.notes && (
                        <p className="mt-1 max-w-[60ch] break-words whitespace-pre-line text-muted">
                          {injection.notes}
                        </p>
                      )}
                      <Link
                        href={`${ROUTES.injections}/${injection.id}`}
                        aria-label={`Corrigir aplicação de ${formatDateTime(injection.injectedAt)}`}
                        className="inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4"
                      >
                        Corrigir
                      </Link>
                    </div>
                    <SitePicture
                      site={injection.site}
                      className="hidden h-24 shrink-0 @3xs:block"
                    />
                  </li>
                );
              })}
          </ul>
        </section>
      ))}
    </div>
  );
}

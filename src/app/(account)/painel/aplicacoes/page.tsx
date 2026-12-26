import { auth } from "@clerk/nextjs/server";
import { History, Plus } from "lucide-react";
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
  weekdayOf,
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
    <div className="flex flex-col gap-6">
      <PageHeader title="Suas aplicações" icon={History} />
      <SavedNotice show={(await searchParams).salvo === "1"} />
      {injections.length === 0 && (
        <div className="flex flex-col items-center gap-5 py-6 text-center">
          <SitePicture site="abdomen" className="h-36" />
          <p>Nenhuma aplicação registrada ainda.</p>
          <Link href={ROUTES.newInjection} className={buttonClass("primary")}>
            <Plus aria-hidden="true" strokeWidth={3} className="size-6 shrink-0" />
            Registrar aplicação
          </Link>
        </div>
      )}
      {months.map((month) => (
        <section key={month} className="flex flex-col gap-3">
          <h2 className="text-section font-bold first-letter:uppercase">
            {formatMonth(`${month}-01`)}
          </h2>
          <ul className="flex flex-col gap-3">
            {injections
              .filter(({ injectedAt }) => monthOf(injectedAt) === month)
              .map((injection) => {
                const date = toLocalDate(injection.injectedAt);
                return (
                  <li
                    key={injection.id}
                    className="@container flex flex-wrap items-start gap-4 rounded-3xl bg-panel p-3"
                  >
                    <span
                      style={{ backgroundColor: `var(--color-day-${weekdayOf(date)})` }}
                      className="flex size-16 shrink-0 flex-col items-center justify-center rounded-2xl font-display leading-none font-bold"
                    >
                      <span className="text-2xl leading-none font-extrabold">{date.slice(8)}</span>
                      <span>{formatShortWeekday(date)}</span>
                    </span>
                    <div className="min-w-0 flex-1 basis-28 py-1">
                      <p className="font-display text-lg leading-tight font-bold">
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
                      className="hidden h-16 shrink-0 @3xs:block"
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

import { auth } from "@clerk/nextjs/server";
import type { Metadata } from "next";
import Link from "next/link";
import { buttonClass } from "@/components/button-link";
import { SavedNotice } from "@/components/saved-notice";
import { WeekStrip } from "@/components/week-strip";
import { ROUTES } from "@/config/app";
import { formatDate, formatDateTime, toLocalDate } from "@/lib/dates";
import { formatDose, labelOf, SITES } from "@/lib/records";
import { weekSince } from "@/lib/week";
import { withTreatment } from "@/server/auth/health-access";
import { getLastInjection } from "@/server/records/injections";

export const metadata: Metadata = { title: "Sua semana" };

const linkClass =
  "inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4";

export default async function DashboardPage({ searchParams }: PageProps<"/painel">) {
  await auth.protect();
  const { treatment, last } = await withTreatment(async (tx, userId, treatment) => ({
    treatment,
    last: await getLastInjection(tx, userId),
  }));
  const week = last && weekSince(toLocalDate(last.injectedAt), toLocalDate(new Date()));
  const inWeek = week && week.daysSince < 7;

  return (
    <div className="flex flex-col gap-8">
      <SavedNotice show={(await searchParams).salvo === "1"} />
      <section className="flex flex-col gap-6">
        <h1 className="text-title font-bold">
          {!week
            ? "Sua semana começa na próxima aplicação"
            : inWeek
              ? `Dia ${week.daysSince + 1} da sua semana`
              : `Última aplicação há ${week.daysSince} dias`}
        </h1>
        {week && (
          <WeekStrip days={week.days}>
            {inWeek
              ? "O dia 1 é o da aplicação, em amarelo. Hoje está com contorno."
              : `A semana que começou em ${formatDate(week.days[0]?.date ?? "")}.`}
          </WeekStrip>
        )}
        <Link href={ROUTES.newInjection} className={buttonClass("primary")}>
          Registrar aplicação
        </Link>
        {week && !inWeek && (
          <Link href={ROUTES.guide} className={linkClass}>
            Ver o que a bula diz sobre dose esquecida
          </Link>
        )}
      </section>

      <dl className="divide-y divide-border">
        {last && (
          <div className="py-3">
            <dt className="text-sm text-muted">Última aplicação</dt>
            <dd className="first-letter:uppercase">{formatDateTime(last.injectedAt)}</dd>
            <dd>
              {labelOf(SITES, last.site)}, {formatDose(last.doseMg)}
            </dd>
          </div>
        )}
        <div className="py-3">
          <dt className="text-sm text-muted">Dose da receita que você informou</dt>
          <dd>
            {formatDose(treatment.currentDose.doseMg)}, desde{" "}
            {formatDate(treatment.currentDose.startedOn)}
          </dd>
          <dd>
            <Link href={ROUTES.treatment} className={linkClass}>
              Ver tratamento
            </Link>
          </dd>
        </div>
      </dl>
    </div>
  );
}

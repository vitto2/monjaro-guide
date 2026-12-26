import { auth } from "@clerk/nextjs/server";
import { Plus } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { buttonClass } from "@/components/button-link";
import { PenPicture, SitePicture, VialPicture, WeekPicture } from "@/components/illustrations";
import { SavedNotice } from "@/components/saved-notice";
import { WeekArc } from "@/components/week-arc";
import { ROUTES } from "@/config/app";
import { formatDate, formatLongDay, formatLongWeekday, formatTime, toLocalDate } from "@/lib/dates";
import { formatDose, labelOf, otherSites, SITES } from "@/lib/records";
import { weekSince } from "@/lib/week";
import { withTreatment } from "@/server/auth/health-access";
import { getLastInjection } from "@/server/records/injections";

export const metadata: Metadata = { title: "Hoje" };

const linkClass =
  "inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4";
const tileClass = "flex min-w-0 flex-col gap-3 rounded-3xl bg-panel p-5";

export default async function DashboardPage({ searchParams }: PageProps<"/painel">) {
  await auth.protect();
  const { treatment, last } = await withTreatment(async (tx, userId, treatment) => ({
    treatment,
    last: await getLastInjection(tx, userId),
  }));
  const today = toLocalDate(new Date());
  const lastDate = last && toLocalDate(last.injectedAt);
  const week = lastDate ? weekSince(lastDate, today) : null;
  const inWeek = week && week.daysSince < 7;
  const { currentDose, presentation } = treatment;

  return (
    <div className="flex flex-col gap-6">
      <section className="-mx-4 -mt-6 flex flex-col items-center gap-6 rounded-b-[2.5rem] bg-today px-4 pt-4 pb-7 md:mx-0 md:mt-0 md:rounded-[2.5rem] md:pt-7">
        <p className="font-display text-lg font-semibold first-letter:uppercase">
          {formatLongDay(today)}
        </p>
        {week ? (
          <WeekArc days={week.days}>
            <h1 className="flex flex-col items-center leading-tight">
              {inWeek ? (
                <>
                  <span className="text-[min(3.75rem,15cqw)] font-extrabold">
                    Dia {week.daysSince + 1}
                  </span>{" "}
                  <span className="font-sans text-[min(1.125rem,4.8cqw)] font-semibold">
                    da sua semana
                  </span>
                </>
              ) : (
                <>
                  <span className="text-[min(3rem,12cqw)] font-extrabold">
                    {week.daysSince} dias
                  </span>{" "}
                  <span className="font-sans text-[min(1.125rem,4.8cqw)] font-semibold">
                    desde a última aplicação
                  </span>
                </>
              )}
            </h1>
          </WeekArc>
        ) : (
          <>
            <WeekPicture className="w-64" />
            <h1 className="max-w-[16ch] text-center text-title font-extrabold">
              Sua semana começa na próxima aplicação
            </h1>
          </>
        )}
        <Link href={ROUTES.newInjection} className={buttonClass("primary")}>
          <Plus aria-hidden="true" strokeWidth={3} className="size-6 shrink-0" />
          Registrar aplicação
        </Link>
        {week && !inWeek && (
          <Link
            href={ROUTES.guide}
            className="-my-2 inline-flex min-h-11 items-center text-center font-semibold underline underline-offset-4"
          >
            Ver o que a bula diz sobre dose esquecida
          </Link>
        )}
      </section>

      <SavedNotice show={(await searchParams).salvo === "1"} />

      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(17rem,100%),1fr))] gap-4">
        {last && lastDate && (
          <section className={tileClass}>
            <h2 className="font-display text-lg font-bold">Última aplicação</h2>
            <div className="flex flex-wrap items-center gap-4">
              <SitePicture site={last.site} className="h-24 shrink-0" />
              <div className="min-w-0 flex-1 basis-36">
                <p className="font-semibold">{labelOf(SITES, last.site)}</p>
                <p>{formatDose(last.doseMg)}</p>
                <p className="text-muted">
                  {formatLongWeekday(lastDate)}, {formatDate(lastDate)}, às{" "}
                  {formatTime(last.injectedAt)}
                </p>
              </div>
            </div>
          </section>
        )}
        {last && (
          <section className={tileClass}>
            <h2 className="font-display text-lg font-bold">Para alternar o local</h2>
            <ul className="flex flex-wrap gap-6">
              {otherSites(last.site).map(({ value, label }) => (
                <li key={value} className="flex flex-col items-center gap-2 text-center">
                  <SitePicture site={value} className="h-20" />
                  {label}
                </li>
              ))}
            </ul>
          </section>
        )}
        <section className={`${tileClass} col-span-full`}>
          <h2 className="font-display text-lg font-bold">Dose da receita que você informou</h2>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {presentation === "pen" ? (
              <PenPicture className="w-40 max-w-full" />
            ) : (
              <VialPicture className="h-20 shrink-0" />
            )}
            <div>
              <p className="font-display text-section font-bold">
                {formatDose(currentDose.doseMg)}
              </p>
              <p className="text-muted">desde {formatDate(currentDose.startedOn)}</p>
              <Link href={ROUTES.treatment} className={linkClass}>
                Ver tratamento
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

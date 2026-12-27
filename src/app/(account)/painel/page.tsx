import { auth } from "@clerk/nextjs/server";
import { Plus } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { buttonClass } from "@/components/button-link";
import { PenPicture, SitePicture, VialPicture } from "@/components/illustrations";
import { SavedNotice } from "@/components/saved-notice";
import { WeekPosition, WeekTray } from "@/components/week-tray";
import { ROUTES } from "@/config/app";
import { formatDate, formatLongDay, formatLongWeekday, formatTime, toLocalDate } from "@/lib/dates";
import { formatDose, labelOf, otherSites, SITES } from "@/lib/records";
import { weekSince } from "@/lib/week";
import { withTreatment } from "@/server/auth/health-access";
import { getLastInjection } from "@/server/records/injections";

export const metadata: Metadata = { title: "Hoje" };

const headingClass = "font-display font-semibold text-muted";
const valueClass = "font-display text-title font-medium";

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
  const shortToday = `${formatLongWeekday(today)}, ${formatDate(today).slice(0, 5)}`;

  return (
    <div className="flex flex-col gap-6">
      <section
        data-deep
        className="-mt-6 flex flex-col gap-4 band pt-2 pb-6 on-deep md:-mt-8 md:pt-6 md:pb-10"
      >
        {week ? (
          <WeekTray days={week.days}>
            <WeekPosition
              as="h1"
              value={inWeek ? `Dia ${week.daysSince + 1}` : `${week.daysSince} dias`}
              note={inWeek ? "da sua semana" : "desde a última aplicação"}
              detail={shortToday}
            />
          </WeekTray>
        ) : (
          <div className="py-6">
            <p className="text-deep-text first-letter:uppercase">{formatLongDay(today)}</p>
            <h1 className="mt-3 max-w-[14ch] font-display text-[min(2.75rem,11vw)] leading-[1.05] font-medium tracking-[-0.04em]">
              Sua semana começa na próxima aplicação
            </h1>
          </div>
        )}
        <Link href={ROUTES.newInjection} className={buttonClass("accent")}>
          <Plus aria-hidden="true" strokeWidth={2.25} className="size-5 shrink-0" />
          Registrar aplicação
        </Link>
        {week && !inWeek && (
          <Link
            href={ROUTES.guide}
            className="inline-flex min-h-11 items-center self-center text-center underline underline-offset-4"
          >
            Ver o que a bula diz sobre dose esquecida
          </Link>
        )}
      </section>

      <SavedNotice show={(await searchParams).salvo === "1"} />

      <div data-stagger className="flex flex-col divide-y divide-border">
        {last && lastDate && (
          <section className="flex flex-wrap items-center gap-x-8 gap-y-4 pb-7">
            <SitePicture site={last.site} className="h-40 shrink-0" />
            <div className="min-w-0 flex-1 basis-44">
              <h2 className={headingClass}>Última aplicação</h2>
              <p className={`${valueClass} mt-2`}>{labelOf(SITES, last.site)}</p>
              <p className="mt-2">{formatDose(last.doseMg)}</p>
              <p className="text-pretty text-muted">
                {formatLongWeekday(lastDate)}, {formatDate(lastDate)}, às{" "}
                {formatTime(last.injectedAt)}
              </p>
            </div>
          </section>
        )}
        {last && (
          <section className="py-7">
            <h2 className={headingClass}>Para alternar o local</h2>
            <ul className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(min(9rem,100%),1fr))] gap-4">
              {otherSites(last.site).map(({ value, label }) => (
                <li key={value} className="flex min-w-0 items-center gap-4">
                  <SitePicture site={value} className="h-28 shrink-0" />
                  <span className="min-w-0 font-display text-lg leading-tight font-medium">
                    {label}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}
        <section className={last ? "pt-7" : undefined}>
          <h2 className={headingClass}>Dose da receita que você informou</h2>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
            <p className={valueClass}>{formatDose(currentDose.doseMg)}</p>
            {presentation === "pen" ? (
              <PenPicture className="w-44 max-w-full" />
            ) : (
              <VialPicture className="h-20 shrink-0" />
            )}
          </div>
          <p className="text-muted">desde {formatDate(currentDose.startedOn)}</p>
          <Link
            href={ROUTES.treatment}
            className="inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4"
          >
            Ver tratamento
          </Link>
        </section>
      </div>
    </div>
  );
}

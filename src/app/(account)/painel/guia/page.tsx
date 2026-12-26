import { auth } from "@clerk/nextjs/server";
import { BookOpen, CalendarRange, CalendarSync, Clock, type LucideIcon } from "lucide-react";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { DateTimeline } from "@/components/date-timeline";
import { IconBadge } from "@/components/icon-badge";
import { LeafletRule } from "@/components/leaflet-rule";
import { PageHeader } from "@/components/page-header";
import { LEAFLET_RULES, type RuleId } from "@/content/clinical/rules";
import { formatDate, formatDateTime, toLocalDate, toLocalDateTime } from "@/lib/dates";
import {
  fourWeeksAtDose,
  minimumIntervalEnd,
  missedDoseWindow,
  type WindowStatus,
} from "@/lib/leaflet-dates";
import { formatDose } from "@/lib/records";
import { withNow } from "@/lib/timeline";
import { withTreatment } from "@/server/auth/health-access";
import { getLastInjection } from "@/server/records/injections";

export const metadata: Metadata = { title: "Regras da bula" };

const STATUS_TEXT: Record<WindowStatus, string> = {
  before: "Ainda não se passaram 7 dias desde a última aplicação registrada.",
  within: "Já se passaram 7 dias, e o prazo de 96 horas ainda não terminou.",
  after: "O prazo de 96 horas já terminou.",
};

const NO_INJECTION = <p>As datas aparecem depois que você registrar uma aplicação.</p>;

export default async function GuidePage() {
  await auth.protect();
  const { treatment, last } = await withTreatment(async (tx, userId, treatment) => ({
    treatment,
    last: await getLastInjection(tx, userId),
  }));
  const now = new Date();
  const moment = (label: string, instant: Date) => ({
    label,
    at: toLocalDateTime(instant),
    text: formatDateTime(instant),
  });
  const rules = LEAFLET_RULES[treatment.presentation];
  const { currentDose } = treatment;
  const fourWeeks = fourWeeksAtDose(currentDose.startedOn);
  const missed = last && missedDoseWindow(last.injectedAt, now);

  const sections: { id: RuleId; icon: LucideIcon; dates: ReactNode }[] = [
    {
      id: "missed-dose",
      icon: Clock,
      dates: missed ? (
        <>
          <DateTimeline
            entries={withNow(
              [
                moment("Última aplicação registrada", last.injectedAt),
                moment("7 dias depois", missed.dueAt),
                moment("Fim das 96 horas seguintes", missed.deadline),
              ],
              now,
              formatDateTime(now),
            )}
          />
          <p className="max-w-[60ch] text-pretty">{STATUS_TEXT[missed.status]}</p>
          <p className="max-w-[60ch] text-sm text-pretty text-muted">
            A conta parte da última aplicação registrada. Se o seu dia usual é outro, conte a partir
            dele.
          </p>
        </>
      ) : (
        NO_INJECTION
      ),
    },
    {
      id: "changing-day",
      icon: CalendarSync,
      dates: last ? (
        <DateTimeline
          entries={withNow(
            [
              moment("Última aplicação registrada", last.injectedAt),
              moment("72 horas depois", minimumIntervalEnd(last.injectedAt)),
            ],
            now,
            formatDateTime(now),
          )}
        />
      ) : (
        NO_INJECTION
      ),
    },
    {
      id: "escalation",
      icon: CalendarRange,
      dates: (
        <DateTimeline
          entries={withNow(
            [
              {
                label: "Dose da receita que você informou",
                at: currentDose.startedOn,
                text: `${formatDose(currentDose.doseMg)}, desde ${formatDate(currentDose.startedOn)}`,
              },
              { label: "4 semanas nessa dose", at: fourWeeks, text: formatDate(fourWeeks) },
            ],
            now,
            formatDate(toLocalDate(now)),
          )}
        />
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-10">
      <PageHeader title="Regras da bula" icon={BookOpen}>
        <p>
          O texto da bula e as suas datas, lado a lado. Quem decide sobre a dose e sobre o que fazer
          é o profissional que acompanha você.
        </p>
      </PageHeader>
      {sections.map(({ id, icon, dates }) => (
        <section key={id} className="flex flex-col gap-5">
          <div className="flex items-center gap-4">
            <IconBadge icon={icon} />
            <h2 className="text-section font-semibold">{rules[id].title}</h2>
          </div>
          {dates}
          <LeafletRule rule={rules[id]} />
        </section>
      ))}
    </div>
  );
}

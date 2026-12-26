import { auth } from "@clerk/nextjs/server";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { LeafletRule } from "@/components/leaflet-rule";
import { LEAFLET_RULES, type RuleId } from "@/content/clinical/rules";
import { formatDate, formatDateTime } from "@/lib/dates";
import {
  fourWeeksAtDose,
  minimumIntervalEnd,
  missedDoseWindow,
  type WindowStatus,
} from "@/lib/leaflet-dates";
import { formatDose } from "@/lib/records";
import { withTreatment } from "@/server/auth/health-access";
import { getLastInjection } from "@/server/records/injections";

export const metadata: Metadata = { title: "Regras da bula" };

const STATUS_TEXT: Record<WindowStatus, string> = {
  before: "Ainda não se passaram 7 dias desde a última aplicação registrada.",
  within: "Já se passaram 7 dias, e o prazo de 96 horas ainda não terminou.",
  after: "O prazo de 96 horas já terminou.",
};

function DateList({ rows }: { rows: [label: string, value: string][] }) {
  return (
    <dl className="rounded-xl bg-surface px-4 py-2">
      {rows.map(([label, value]) => (
        <div key={label} className="py-2">
          <dt className="text-sm text-muted">{label}</dt>
          <dd className="font-semibold first-letter:uppercase">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

const NO_INJECTION = <p>As datas aparecem depois que você registrar uma aplicação.</p>;

export default async function GuidePage() {
  await auth.protect();
  const { treatment, last } = await withTreatment(async (tx, userId, treatment) => ({
    treatment,
    last: await getLastInjection(tx, userId),
  }));
  const rules = LEAFLET_RULES[treatment.presentation];
  const { currentDose } = treatment;
  const missed = last && missedDoseWindow(last.injectedAt, new Date());

  const sections: { id: RuleId; dates: ReactNode }[] = [
    {
      id: "missed-dose",
      dates: missed ? (
        <>
          <DateList
            rows={[
              ["Última aplicação registrada", formatDateTime(last.injectedAt)],
              ["7 dias depois", formatDateTime(missed.dueAt)],
              ["Fim das 96 horas seguintes", formatDateTime(missed.deadline)],
            ]}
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
      dates: last ? (
        <DateList
          rows={[
            ["Última aplicação registrada", formatDateTime(last.injectedAt)],
            ["72 horas depois", formatDateTime(minimumIntervalEnd(last.injectedAt))],
          ]}
        />
      ) : (
        NO_INJECTION
      ),
    },
    {
      id: "escalation",
      dates: (
        <DateList
          rows={[
            [
              "Dose da receita que você informou",
              `${formatDose(currentDose.doseMg)}, desde ${formatDate(currentDose.startedOn)}`,
            ],
            ["4 semanas nessa dose", formatDate(fourWeeksAtDose(currentDose.startedOn))],
          ]}
        />
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-3">
        <h1 className="text-title font-bold">Regras da bula</h1>
        <p className="max-w-[60ch] text-pretty">
          Aqui ficam o texto da bula e as suas datas, lado a lado. Quem decide sobre a dose e sobre
          o que fazer é o profissional que acompanha você.
        </p>
      </div>
      {sections.map(({ id, dates }) => (
        <section key={id} className="flex flex-col gap-4">
          <h2 className="text-section font-bold">{rules[id].title}</h2>
          {dates}
          <LeafletRule rule={rules[id]} />
        </section>
      ))}
    </div>
  );
}

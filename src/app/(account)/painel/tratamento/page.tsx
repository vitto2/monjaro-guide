import { auth } from "@clerk/nextjs/server";
import type { Metadata } from "next";
import { ConfirmAction } from "@/components/confirm-action";
import { Disclosure } from "@/components/disclosure";
import { PenPicture, VialPicture } from "@/components/illustrations";
import { PageHeader } from "@/components/page-header";
import { SavedNotice } from "@/components/saved-notice";
import { formatDate, toLocalDate } from "@/lib/dates";
import { formatDose, labelOf, PRESENTATIONS } from "@/lib/records";
import { withHealthConsent } from "@/server/auth/health-access";
import { getTreatment } from "@/server/records/treatment";
import { removeDose } from "./actions";
import { DoseForm, EditTreatmentForm, NewTreatmentForm } from "./forms";

export const metadata: Metadata = { title: "Tratamento" };

export default async function TreatmentPage({ searchParams }: PageProps<"/painel/tratamento">) {
  await auth.protect();
  const treatment = await withHealthConsent(getTreatment);
  const today = toLocalDate(new Date());

  if (!treatment) {
    return (
      <div className="flex flex-col gap-6">
        <PageHeader title="Seu tratamento">
          <p className="font-semibold">Passo 2 de 2: o que está na sua receita</p>
        </PageHeader>
        <p className="max-w-[60ch] text-pretty">
          Tenha a receita por perto. Por enquanto, o app acompanha só a tirzepatida.
        </p>
        <NewTreatmentForm today={today} />
      </div>
    );
  }

  const { doses, currentDose } = treatment;
  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-6">
        <PageHeader title="Seu tratamento">
          <div className="mt-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-5 rounded-[1.625rem] border border-deep-figure bg-deep-panel px-6 py-7">
            <p>
              <span className="block font-display text-[min(4.5rem,18vw)] leading-[0.9] tracking-[-0.05em] text-surface">
                {formatDose(currentDose.doseMg)}
              </span>
              <span className="mt-3 block">
                dose da receita, desde {formatDate(currentDose.startedOn)}
              </span>
            </p>
            {treatment.presentation === "pen" ? (
              <PenPicture className="w-56 max-w-full" />
            ) : (
              <VialPicture className="h-32" />
            )}
          </div>
        </PageHeader>
        <SavedNotice show={(await searchParams).salvo === "1"} />
        <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
          {[
            [
              "Medicamento",
              `Tirzepatida, ${labelOf(PRESENTATIONS, treatment.presentation).toLowerCase()}`,
            ],
            ["Início", formatDate(treatment.startedOn)],
          ].map(([term, value]) => (
            <div key={term}>
              <dt className="font-display font-semibold text-muted">{term}</dt>
              <dd className="font-display text-section font-medium">{value}</dd>
            </div>
          ))}
        </dl>
        <Disclosure
          // A saved change closes the form.
          key={`${treatment.presentation} ${treatment.startedOn}`}
          summary="Corrigir medicamento ou início"
        >
          <EditTreatmentForm
            today={today}
            presentation={treatment.presentation}
            startedOn={treatment.startedOn}
          />
        </Disclosure>
      </div>

      <section className="flex flex-col gap-4">
        <h2 className="text-section font-semibold">Doses que você informou</h2>
        <ul className="divide-y divide-border card">
          {doses.map((dose) => (
            <li key={dose.id} className="px-5 py-3">
              <p className="py-1">
                <span className="font-display font-semibold">{formatDose(dose.doseMg)}</span>, desde{" "}
                {formatDate(dose.startedOn)}
              </p>
              {doses.length > 1 && (
                <ConfirmAction
                  action={removeDose.bind(null, dose.id)}
                  summary={`Apagar a dose de ${formatDate(dose.startedOn)}`}
                  confirmLabel="Apagar dose"
                >
                  Isso não pode ser desfeito. As aplicações registradas não mudam.
                </ConfirmAction>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-section font-semibold">A receita mudou?</h2>
        <p className="max-w-[60ch] text-pretty">
          Registre aqui a dose que o profissional receitou. Para corrigir uma dose, informe a mesma
          data com o valor certo.
        </p>
        <Disclosure
          key={doses.map(({ startedOn, doseMg }) => `${startedOn} ${doseMg}`).join()}
          summary="Registrar outra dose da receita"
        >
          <DoseForm today={today} />
        </Disclosure>
      </section>
    </div>
  );
}

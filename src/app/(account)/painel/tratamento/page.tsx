import { auth } from "@clerk/nextjs/server";
import type { Metadata } from "next";
import { ConfirmAction } from "@/components/confirm-action";
import { SavedNotice } from "@/components/saved-notice";
import { formatDate, toLocalDate } from "@/lib/dates";
import { formatDose, labelOf, PRESENTATIONS } from "@/lib/records";
import { withHealthConsent } from "@/server/auth/health-access";
import { getTreatment } from "@/server/records/treatment";
import { removeDose } from "./actions";
import { DoseForm, EditTreatmentForm, NewTreatmentForm } from "./forms";

export const metadata: Metadata = { title: "Tratamento" };

const summaryClass =
  "flex min-h-11 cursor-pointer items-center font-semibold text-primary underline underline-offset-4";

export default async function TreatmentPage({ searchParams }: PageProps<"/painel/tratamento">) {
  await auth.protect();
  const treatment = await withHealthConsent(getTreatment);
  const today = toLocalDate(new Date());

  if (!treatment) {
    return (
      <div className="flex flex-col gap-6">
        <h1 className="text-title font-bold">Seu tratamento</h1>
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
      <div className="flex flex-col gap-4">
        <h1 className="text-title font-bold">Seu tratamento</h1>
        <SavedNotice show={(await searchParams).salvo === "1"} />
        <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
          <dt className="text-muted">Medicamento</dt>
          <dd>Tirzepatida, {labelOf(PRESENTATIONS, treatment.presentation).toLowerCase()}</dd>
          <dt className="text-muted">Início</dt>
          <dd>{formatDate(treatment.startedOn)}</dd>
          <dt className="text-muted">Dose da receita</dt>
          <dd>
            {formatDose(currentDose.doseMg)}, desde {formatDate(currentDose.startedOn)}
          </dd>
        </dl>
        <details>
          <summary className={summaryClass}>Corrigir medicamento ou início</summary>
          <div className="mt-4">
            <EditTreatmentForm
              today={today}
              presentation={treatment.presentation}
              startedOn={treatment.startedOn}
            />
          </div>
        </details>
      </div>

      <section className="flex flex-col gap-4">
        <h2 className="text-section font-bold">Doses que você informou</h2>
        <ul className="divide-y divide-border">
          {doses.map((dose) => (
            <li key={dose.id} className="py-3">
              <p>
                <span className="font-semibold">{formatDose(dose.doseMg)}</span>, desde{" "}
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
        <h2 className="text-section font-bold">A receita mudou?</h2>
        <p className="max-w-[60ch] text-pretty">
          Registre aqui a dose que o profissional receitou. Para corrigir uma dose, informe a mesma
          data com o valor certo.
        </p>
        <DoseForm today={today} />
      </section>
    </div>
  );
}

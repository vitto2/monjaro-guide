import { auth } from "@clerk/nextjs/server";
import type { Metadata } from "next";
import { LeafletRule } from "@/components/leaflet-rule";
import { ROUTES } from "@/config/app";
import { LEAFLET_RULES } from "@/content/clinical/rules";
import { toLocalDateTime } from "@/lib/dates";
import { doseToInput, otherSites } from "@/lib/records";
import { withTreatment } from "@/server/auth/health-access";
import { getLastInjection } from "@/server/records/injections";
import { addInjection } from "../actions";
import { InjectionForm } from "../injection-form";

export const metadata: Metadata = { title: "Registrar aplicação" };

export default async function NewInjectionPage() {
  await auth.protect();
  const { treatment, last } = await withTreatment(async (tx, userId, treatment) => ({
    treatment,
    last: await getLastInjection(tx, userId),
  }));
  const now = toLocalDateTime(new Date());
  const siteHint = last
    ? `Para alternar o local: ${otherSites(last.site)
        .map((site) => site.label.toLowerCase())
        .join(" ou ")}.`
    : undefined;

  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-title font-bold">Registrar aplicação</h1>
      <InjectionForm
        action={addInjection}
        submitLabel="Salvar aplicação"
        now={now}
        lastSite={last?.site}
        siteHint={siteHint}
        defaults={{ injectedAt: now, doseMg: doseToInput(treatment.currentDose.doseMg) }}
      />
      <p className="max-w-[60ch] text-pretty">
        Aplicou mais do que a receita indica?{" "}
        <a
          href={ROUTES.emergency}
          className="font-semibold text-emergency underline underline-offset-4"
        >
          Veja o que fazer na página de emergência
        </a>
        .
      </p>
      <section className="flex flex-col gap-3">
        <h2 className="text-section font-bold">O que a bula diz sobre o local</h2>
        <LeafletRule rule={LEAFLET_RULES[treatment.presentation].site} />
      </section>
    </div>
  );
}

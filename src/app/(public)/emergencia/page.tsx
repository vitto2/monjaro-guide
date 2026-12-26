import type { Metadata } from "next";
import { Phone } from "lucide-react";
import { ReviewNotice } from "@/components/review-notice";
import { EMERGENCY_CALL, EMERGENCY_SIGNS } from "@/content/clinical/emergency";
import type { ClinicalSource } from "@/content/clinical/schema";
import { formatDate } from "@/lib/dates";

export const metadata: Metadata = {
  title: "Emergência",
  description: "Ligue 192 (SAMU). Quando procurar atendimento durante o tratamento.",
};

// Built once as a static file: no login, no database, no third party.
export const dynamic = "force-static";

const ALL_ITEMS = [EMERGENCY_CALL, ...EMERGENCY_SIGNS];
const HAS_DRAFT = ALL_ITEMS.some((item) => item.review.status === "draft");
const SOURCES: ClinicalSource[] = [
  ...new Map(ALL_ITEMS.map(({ source }) => [source.id, source])).values(),
];

export default function EmergencyPage() {
  return (
    <div className="flex flex-col gap-10">
      <section className="-mx-4 -mt-6 flex flex-col gap-4 rounded-b-[2.5rem] bg-emergency-soft px-4 pt-6 pb-8 md:mx-0 md:mt-0 md:rounded-[2.5rem] md:px-8">
        <h1 className="text-[min(2.25rem,11vw)] leading-tight font-extrabold">Emergência</h1>
        <p className="max-w-[60ch] text-lg">Se você acha que é grave, ligue agora.</p>
        <a
          href="tel:192"
          className="flex min-h-20 flex-wrap items-center justify-center gap-4 rounded-[2.5rem] bg-emergency px-5 py-4 text-center font-display text-[min(1.875rem,10vw)] leading-tight font-bold text-surface transition-colors duration-150 hover:bg-emergency-hover active:bg-emergency-hover"
        >
          <Phone aria-hidden="true" className="size-8 shrink-0" />
          Ligar 192 (SAMU)
        </a>
        <p>{EMERGENCY_CALL.text}</p>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-section font-bold">Procure atendimento se tiver</h2>
        {HAS_DRAFT && (
          <ReviewNotice title="Conteúdo em revisão: a revisar por médico">
            Esta lista está incompleta. Na dúvida, procure atendimento, mesmo que o seu sintoma não
            esteja aqui.
          </ReviewNotice>
        )}
        <ul className="flex flex-col gap-3">
          {EMERGENCY_SIGNS.map((item) => (
            <li key={item.id} className="rounded-3xl bg-panel p-5">
              <h3 className="text-lg leading-tight font-bold">{item.title}</h3>
              <p className="mt-1 max-w-[60ch] text-pretty">{item.text}</p>
              {item.phone && (
                <a
                  href={`tel:${item.phone.replaceAll(" ", "")}`}
                  className="inline-flex min-h-11 items-center gap-2 font-semibold text-primary underline underline-offset-4"
                >
                  <Phone aria-hidden="true" className="size-5 shrink-0" />
                  Ligar {item.phone}
                </a>
              )}
              <p className="mt-1 text-sm text-muted">Bula, {item.section.toLowerCase()}</p>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-section font-bold">Fontes</h2>
        <ul className="mt-3 space-y-3 text-sm">
          {SOURCES.map((source) => (
            <li key={source.id}>
              <a
                href={source.url}
                rel="noreferrer"
                className="inline-flex min-h-11 items-center text-primary underline underline-offset-4"
              >
                {source.title}
              </a>
              <p className="text-muted">
                {source.documentDate
                  ? `Aprovada pela Anvisa em ${formatDate(source.documentDate)}. `
                  : ""}
                Consultada em {formatDate(source.accessedOn)}.
              </p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

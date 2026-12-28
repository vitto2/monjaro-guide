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
  ...new Map(
    ALL_ITEMS.flatMap(({ source, support }) => [source, ...(support ? [support.source] : [])]).map(
      (source) => [source.id, source],
    ),
  ).values(),
];

export default function EmergencyPage() {
  return (
    // No entrance animation: in an emergency, everything is there at once.
    <div data-still className="flex flex-col gap-10">
      <section className="-mx-4 -mt-6 flex flex-col gap-4 border-b border-emergency bg-emergency-soft px-4 pt-6 pb-8 md:mx-0 md:mt-0 md:rounded-xl md:border md:px-6">
        <h1 className="text-title font-semibold">Emergência</h1>
        <p className="max-w-[60ch] text-lg">Se você acha que é grave, ligue agora.</p>
        <a
          href="tel:192"
          className="flex min-h-20 flex-wrap items-center justify-center gap-4 rounded-xl bg-emergency px-5 py-4 text-center font-display text-[min(1.75rem,10vw)] leading-tight font-semibold text-surface transition-colors duration-150 hover:bg-emergency-hover active:bg-emergency-hover"
        >
          <Phone aria-hidden="true" className="size-7 shrink-0" />
          Ligar 192 (SAMU)
        </a>
        <p>{EMERGENCY_CALL.text}</p>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-section font-semibold">Procure atendimento se tiver</h2>
        {HAS_DRAFT && (
          <ReviewNotice title="Conteúdo em revisão: a revisar por médico">
            Esta lista está incompleta. Na dúvida, procure atendimento, mesmo que o seu sintoma não
            esteja aqui.
          </ReviewNotice>
        )}
        <ul className="divide-y divide-border card">
          {EMERGENCY_SIGNS.map((item) => (
            <li key={item.id} className="p-5">
              <h3 className="leading-tight font-semibold">{item.title}</h3>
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
              <p className="mt-1 text-sm text-muted">
                Bula, {item.section.toLowerCase()}
                {item.support && `. ${item.support.section}`}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-section font-semibold">Fontes</h2>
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

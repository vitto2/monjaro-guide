import { z } from "zod";
import { clinicalItemSchema, type ClinicalItem } from "./schema";
import { LEAFLET_PEN_2026, LEAFLET_VIAL_2026 } from "./sources";

/** Bump when any text below changes. */
export const RULES_CONTENT_VERSION = "2026-12-28.1";

/**
 * Word-for-word quotes, shown between quotation marks: the app repeats the leaflet, it does not
 * give the instruction. "[...]" marks a part left out, always the brand name. Both leaflets of
 * 2026 use these same words; when one changes, give each presentation its own quote again.
 */
const QUOTES = {
  escalation: {
    title: "Como a dose muda, segundo a bula",
    text: "a dose inicial [...] é 2,5 mg uma vez por semana. Após 4 semanas, a dose deve ser aumentada para 5 mg uma vez por semana. Se necessário, aumentos de dose podem ser feitos em acréscimos de 2,5 mg após o mínimo de 4 semanas na dose atual.",
    section: "Seção 6",
  },
  "missed-dose": {
    title: "Dose esquecida",
    text: "Se uma dose for esquecida, ela deverá ser administrada assim que possível dentro de 4 dias (96 horas) após o esquecimento da dose. Caso mais de 4 dias tenham se passado, a dose esquecida não deverá ser administrada, e a próxima dose deverá ser administrada no dia do cronograma usual.",
    section: "Seção 7",
  },
  "changing-day": {
    title: "Mudar o dia da semana",
    text: "o dia da administração semanal pode ser alterado, se necessário, contanto que o intervalo entre as duas doses seja de pelo menos 3 dias (72 horas).",
    section: "Seção 6",
  },
  site: {
    title: "Local da aplicação",
    text: "por via subcutânea no abdome, coxa ou outra pessoa deve administrar na parte de trás do braço. Alterne o local de injeção de cada dose.",
    section: "Seção 6",
  },
} as const;

/**
 * "A dose máxima de [...] é 15 mg uma vez por semana", section 6 of both leaflets, for
 * adults. From 10 to 17 years the maximum is 10 mg, but the app is only for adults. Draft, like
 * the quotes. Only used to catch a typing mistake such as 25 for 2,5.
 */
export const LEAFLET_MAX_DOSE_MG = 15;

const SOURCES = { vial: LEAFLET_VIAL_2026, pen: LEAFLET_PEN_2026 } as const;

export type RuleId = keyof typeof QUOTES;

const buildRules = (presentation: "pen" | "vial") => {
  const entries = Object.entries(QUOTES).map(([id, quote]) => [
    id,
    {
      ...quote,
      id: `${id}-${presentation}`,
      presentations: [presentation],
      source: SOURCES[presentation],
      review: { status: "draft" },
    },
  ]);
  return z.record(z.string(), clinicalItemSchema).parse(Object.fromEntries(entries)) as Record<
    RuleId,
    ClinicalItem
  >;
};

/** Each presentation quotes its own leaflet. */
export const LEAFLET_RULES = { pen: buildRules("pen"), vial: buildRules("vial") } as const;

import { z } from "zod";
import { clinicalItemSchema } from "./schema";
import { LEAFLET_VIAL_2026, SAMU_PAGE } from "./sources";

const draft = { status: "draft" } as const;
const both = ["pen", "vial"] as const;

/** Bump when any text below changes. */
export const EMERGENCY_CONTENT_VERSION = "2026-12-26.1";

export const EMERGENCY_CALL = clinicalItemSchema.parse({
  id: "samu",
  title: "SAMU",
  text: "A ligação é gratuita, de telefone fixo ou celular, e o serviço funciona 24 horas por dia.",
  presentations: [...both],
  source: SAMU_PAGE,
  section: "SAMU 192",
  review: draft,
});

/**
 * Signs named in the leaflet. Where the leaflet does not describe symptoms, the text says so
 * instead of filling the gap. The conservative outcome is always to seek care.
 */
export const EMERGENCY_SIGNS = z.array(clinicalItemSchema).parse([
  {
    id: "allergic-reaction",
    title: "Reação alérgica",
    text: "Inchaço repentino, principalmente nos olhos e na boca, ou vergões vermelhos na pele. A bula relata reações alérgicas graves.",
    presentations: [...both],
    source: LEAFLET_VIAL_2026,
    section: "Seções 3, 4 e 8",
    review: draft,
  },
  {
    id: "overdose",
    title: "Aplicou mais do que a receita indica",
    text: "Procure socorro médico rapidamente e leve a embalagem ou a bula, se possível. Para mais orientações, a bula indica o telefone abaixo.",
    phone: "0800 722 6001",
    presentations: [...both],
    source: LEAFLET_VIAL_2026,
    section: "Seção 9",
    review: draft,
  },
  {
    id: "abdominal-pain",
    title: "Dor na barriga",
    text: "A bula alerta para pancreatite, uma inflamação do pâncreas, mas não explica como reconhecê-la. Por isso, com dor na barriga, procure atendimento.",
    presentations: [...both],
    source: LEAFLET_VIAL_2026,
    section: "Seção 4",
    review: draft,
  },
  {
    id: "dehydration",
    title: "Vômito ou diarreia",
    text: "Podem causar desidratação e prejudicar os rins.",
    presentations: [...both],
    source: LEAFLET_VIAL_2026,
    section: "Seção 4",
    review: draft,
  },
  {
    id: "suicidal-thoughts",
    title: "Pensamentos suicidas ou mudança incomum de humor",
    text: "Inclui depressão que surgiu ou piorou. A bula pede contato imediato com o médico. Se houver risco agora, ligue 192.",
    presentations: [...both],
    source: LEAFLET_VIAL_2026,
    section: "Seção 4",
    review: draft,
  },
  {
    id: "vision-loss",
    title: "Diminuição da visão",
    text: "A bula relata uma condição rara que pode causar perda permanente da visão.",
    presentations: [...both],
    source: LEAFLET_VIAL_2026,
    section: "Seção 8",
    review: draft,
  },
]);

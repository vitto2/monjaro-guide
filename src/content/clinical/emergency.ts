import { z } from "zod";
import { clinicalItemSchema } from "./schema";
import {
  ANVISA_PANCREATITIS_ALERT,
  CVV_PAGE,
  DIABETES_PROTOCOL,
  DIARRHEA_PAGE,
  LEAFLET_VIAL_2026,
  SAMU_PAGE,
} from "./sources";

const draft = { status: "draft" } as const;
const both = ["pen", "vial"] as const;

/** Bump when any text below changes. */
export const EMERGENCY_CONTENT_VERSION = "2026-12-28.1";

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
 * Signs named in the leaflet. Where the leaflet does not describe them, "support" brings the
 * description of another official source, never of memory. Both leaflets of 2026 have the same
 * warnings. The conservative outcome is always to seek care.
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
    text: "Vá logo se a dor for forte e não passar. Ela pode ir para as costas e vir com enjoo e vômito. Segundo a Anvisa, esses sinais sugerem pancreatite, uma inflamação do pâncreas. Com dor mais fraca, procure atendimento também.",
    presentations: [...both],
    source: LEAFLET_VIAL_2026,
    section: "Seção 4",
    support: { source: ANVISA_PANCREATITIS_ALERT, section: "Alerta da Anvisa" },
    review: draft,
  },
  {
    id: "dehydration",
    title: "Vômito ou diarreia",
    text: "Podem causar desidratação e prejudicar os rins. Vá logo se houver piora da diarreia, vômitos repetidos, muita sede, recusa de alimentos, sangue nas fezes ou menos urina.",
    presentations: [...both],
    source: LEAFLET_VIAL_2026,
    section: "Seção 4",
    support: { source: DIARRHEA_PAGE, section: "Ministério da Saúde, complicações da diarreia" },
    review: draft,
  },
  {
    id: "hypoglycemia",
    title: "Sinais de açúcar baixo no sangue (hipoglicemia)",
    text: "Suor, tremor, coração acelerado, palidez, ansiedade, fome, fraqueza, sonolência, tontura ou dificuldade para pensar e falar. O risco é maior para quem também usa insulina ou sulfonilureia. Não dirija. Com confusão, convulsão ou desmaio, ligue 192.",
    presentations: [...both],
    source: LEAFLET_VIAL_2026,
    section: "Seção 4",
    support: {
      source: DIABETES_PROTOCOL,
      section: "Ministério da Saúde, protocolo, quadros 9 e 10",
    },
    review: draft,
  },
  {
    id: "suicidal-thoughts",
    title: "Pensamentos suicidas ou mudança incomum de humor",
    text: "Inclui depressão que surgiu ou piorou. A bula pede contato imediato com o médico. Se houver risco agora, ligue 192. Para conversar, o CVV atende de graça, 24 horas por dia, no 188.",
    phone: "188",
    presentations: [...both],
    source: LEAFLET_VIAL_2026,
    section: "Seção 4",
    support: { source: CVV_PAGE, section: "CVV" },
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
  {
    id: "neck-and-breathing",
    title: "Caroço no pescoço, rouquidão que não passa ou dificuldade para engolir",
    text: "A bula cita esses sinais, e também a falta de ar, ao falar de tumores da tireoide, e pede para conversar com o médico. Com falta de ar, ligue 192.",
    presentations: [...both],
    source: LEAFLET_VIAL_2026,
    section: "Seção 4",
    support: { source: SAMU_PAGE, section: "SAMU, quando chamar" },
    review: draft,
  },
]);

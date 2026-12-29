import { z } from "zod";
import { LEAFLET_MAX_DOSE_MG } from "@/content/clinical/rules";
import { parseLocalDateTime, toLocalDate } from "./dates";

/* Labels and validation of what people type. Limits catch typing mistakes, not clinical ones. */

export const PRESENTATIONS = [
  { value: "pen", label: "Caneta" },
  { value: "vial", label: "Frasco-ampola" },
] as const;

export const SITES = [
  { value: "abdomen", label: "Barriga (abdome)" },
  { value: "thigh", label: "Coxa" },
  { value: "arm", label: "Braço" },
] as const;

export type Presentation = (typeof PRESENTATIONS)[number]["value"];
export type Site = (typeof SITES)[number]["value"];

export const labelOf = <T extends string>(
  options: readonly { value: T; label: string }[],
  value: T,
) => options.find((option) => option.value === value)?.label ?? value;

/** Other sites than the last one. The leaflet asks to alternate, and the person chooses. */
export const otherSites = (last: Site) => SITES.filter((site) => site.value !== last);

export const formatDose = (mg: number) => `${mg.toLocaleString("pt-BR")} mg`;
export const doseToInput = (mg: number) => String(mg).replace(".", ",");

export const NOTES_MAX = 500;
const EARLIEST_DATE = "2000-01-01";
/** Clocks differ a little between the phone and the server. */
const CLOCK_TOLERANCE_MS = 5 * 60 * 1000;

const dose = z
  .string("Escreva a dose da sua receita.")
  .trim()
  .min(1, "Escreva a dose da sua receita.")
  .regex(/^\d{1,2}([.,]\d)?$/, "Escreva só o número, como 2,5.")
  .transform((value) => Number(value.replace(",", ".")))
  .refine((value) => value > 0, "A dose precisa ser maior que zero.")
  .refine(
    (value) => value <= LEAFLET_MAX_DOSE_MG,
    // Anvisa asks for the source of a refusal like this one: docs/seguranca-clinica.md.
    `A bula, na seção 6, traz ${LEAFLET_MAX_DOSE_MG} mg como dose máxima. Confira o número na sua receita.`,
  );

const pastDate = z.iso
  .date("Escolha uma data.")
  .refine((date) => date >= EARLIEST_DATE, "Confira o ano.")
  .refine((date) => date <= toLocalDate(new Date()), "Essa data ainda não chegou.");

const pastDateTime = z
  .string("Escolha a data e a hora.")
  .transform((value, context) => {
    const instant = parseLocalDateTime(value);
    if (instant) return instant;
    context.addIssue({ code: "custom", message: "Escolha a data e a hora." });
    return z.NEVER;
  })
  .refine((instant) => toLocalDate(instant) >= EARLIEST_DATE, "Confira o ano.")
  .refine(
    (instant) => instant.getTime() <= Date.now() + CLOCK_TOLERANCE_MS,
    "Esse horário ainda não chegou.",
  );

const notes = z
  .string()
  .default("")
  // Browsers send line breaks as two characters, and Postgres refuses the null character.
  .transform((value) => value.replaceAll("\r\n", "\n").replaceAll("\0", "").trim())
  .refine((value) => value.length <= NOTES_MAX, `Use até ${NOTES_MAX} caracteres.`)
  .transform((value) => value || null);

const presentation = z.enum(["pen", "vial"], "Escolha caneta ou frasco-ampola.");

export const doseSchema = z.object({ doseMg: dose, doseStartedOn: pastDate });

export const treatmentSchema = z.object({ presentation, startedOn: pastDate });

export const newTreatmentSchema = treatmentSchema
  .extend(doseSchema.shape)
  .refine((value) => value.doseStartedOn >= value.startedOn, {
    path: ["doseStartedOn"],
    message: "Essa data é anterior ao início do tratamento.",
  });

export const injectionSchema = z.object({
  site: z.enum(["abdomen", "thigh", "arm"], "Escolha o local da aplicação."),
  injectedAt: pastDateTime,
  doseMg: dose,
  notes,
});

export const onboardingSchema = z.object({
  adult: z.literal("on", "Para usar o app, é preciso ter 18 anos ou mais."),
  consent: z.literal("on", "Sem essa autorização, o app não pode guardar registros."),
  transfer: z.literal("on", "Sem essa autorização, o app não consegue usar o banco de dados."),
  terms: z.literal("on", "Para usar o app, é preciso aceitar os Termos de uso."),
  edMode: z.literal("on").optional(),
});

export const TOO_MANY = "São muitos registros em pouco tempo. Espere uma hora e tente de novo.";

export const recordIdSchema = z.uuid();

export type DoseInput = z.infer<typeof doseSchema>;
export type TreatmentInput = z.infer<typeof treatmentSchema>;
export type NewTreatmentInput = z.infer<typeof newTreatmentSchema>;
export type InjectionInput = z.infer<typeof injectionSchema>;

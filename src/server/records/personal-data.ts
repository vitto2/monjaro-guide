import { asc, eq } from "drizzle-orm";
import { APP } from "@/config/app";
import { ACTIVITY_LABELS } from "@/lib/activity";
import { labelOf, PRESENTATIONS, SITES } from "@/lib/records";
import {
  accountActivity,
  consents,
  dailyCheckins,
  edScreenings,
  injections,
  proteinEntries,
  symptomEntries,
  treatmentDoses,
  treatments,
  userPreferences,
  users,
} from "../db/schema";
import type { Database } from "../db/users";
import { revokeConsent } from "./consent";

export { deleteUser as eraseAccount } from "../db/users";

/** What the sign-in provider keeps about the person. */
export type SignInData = { emails: string[]; createdAt: Date | null; lastSignInAt: Date | null };

/**
 * Everything the app stores about one person, for the rights of access and portability.
 * tests/personal-data.test.ts fails when a table is missing here. The names are in Portuguese
 * because the file is for the person to read, not only for another system.
 */
export async function exportPersonalData(db: Database, userId: string, signIn: SignInData) {
  const [account] = await db
    .select({ criada_em: users.createdAt, maioridade_confirmada_em: users.adultConfirmedAt })
    .from(users)
    .where(eq(users.id, userId));

  return {
    app: APP.name,
    gerado_em: new Date(),
    observacao:
      "Cópia de tudo o que o app guarda sobre você. Datas com hora estão no horário universal (UTC), três horas à frente de Brasília.",
    login_na_clerk: {
      emails: signIn.emails,
      conta_criada_em: signIn.createdAt,
      ultima_entrada_em: signIn.lastSignInAt,
    },
    conta: account ?? null,
    autorizacoes: await db
      .select({
        versao_do_texto: consents.textVersion,
        dada_em: consents.grantedAt,
        retirada_em: consents.revokedAt,
      })
      .from(consents)
      .where(eq(consents.userId, userId))
      .orderBy(asc(consents.grantedAt)),
    atividade_da_conta: (
      await db
        .select({ o_que: accountActivity.event, quando: accountActivity.createdAt })
        .from(accountActivity)
        .where(eq(accountActivity.userId, userId))
        .orderBy(asc(accountActivity.createdAt))
    ).map((row) => ({ ...row, o_que: ACTIVITY_LABELS[row.o_que] })),
    preferencias: await db
      .select({ modo_ed: userPreferences.edMode, alterado_em: userPreferences.updatedAt })
      .from(userPreferences)
      .where(eq(userPreferences.userId, userId)),
    tratamentos: (
      await db
        .select({
          apresentacao: treatments.presentation,
          inicio: treatments.startedOn,
          fim: treatments.endedOn,
          registrado_em: treatments.createdAt,
        })
        .from(treatments)
        .where(eq(treatments.userId, userId))
        .orderBy(asc(treatments.startedOn))
    ).map((row) => ({
      medicamento: "tirzepatida",
      ...row,
      apresentacao: labelOf(PRESENTATIONS, row.apresentacao),
    })),
    doses_da_receita: await db
      .select({
        dose_mg: treatmentDoses.doseMg,
        inicio: treatmentDoses.startedOn,
        registrada_em: treatmentDoses.createdAt,
      })
      .from(treatmentDoses)
      .where(eq(treatmentDoses.userId, userId))
      .orderBy(asc(treatmentDoses.startedOn)),
    aplicacoes: (
      await db
        .select({
          aplicada_em: injections.injectedAt,
          dose_mg: injections.doseMg,
          local: injections.site,
          observacoes: injections.notes,
          registrada_em: injections.createdAt,
        })
        .from(injections)
        .where(eq(injections.userId, userId))
        .orderBy(asc(injections.injectedAt))
    ).map((row) => ({ ...row, local: labelOf(SITES, row.local) })),
    sintomas: await db
      .select({
        sintoma: symptomEntries.symptom,
        intensidade: symptomEntries.intensity,
        ocorreu_em: symptomEntries.occurredAt,
        resultado_da_triagem: symptomEntries.triageOutcome,
        versao_das_regras: symptomEntries.triageRulesVersion,
        registrado_em: symptomEntries.createdAt,
      })
      .from(symptomEntries)
      .where(eq(symptomEntries.userId, userId))
      .orderBy(asc(symptomEntries.occurredAt)),
    fome: await db
      .select({
        dia: dailyCheckins.localDate,
        fome: dailyCheckins.hunger,
        vontade_de_comer: dailyCheckins.craving,
        registrado_em: dailyCheckins.createdAt,
      })
      .from(dailyCheckins)
      .where(eq(dailyCheckins.userId, userId))
      .orderBy(asc(dailyCheckins.localDate)),
    proteina: await db
      .select({
        dia: proteinEntries.localDate,
        gramas: proteinEntries.grams,
        registrada_em: proteinEntries.createdAt,
      })
      .from(proteinEntries)
      .where(eq(proteinEntries.userId, userId))
      .orderBy(asc(proteinEntries.localDate)),
    rastreio_alimentar: await db
      .select({
        instrumento: edScreenings.instrument,
        versao: edScreenings.instrumentVersion,
        resultado: edScreenings.outcome,
        respondido_em: edScreenings.answeredAt,
      })
      .from(edScreenings)
      .where(eq(edScreenings.userId, userId))
      .orderBy(asc(edScreenings.answeredAt)),
  };
}

/**
 * Erases every health record and ends the consent, because there is nothing left to authorize.
 * The account, the consent history (versions and dates) and the activity of the account, which
 * say nothing about health, stay until the account is deleted.
 */
export async function eraseHealthData(db: Database, userId: string) {
  // Doses and injections go with the treatment.
  for (const table of [
    treatments,
    symptomEntries,
    dailyCheckins,
    proteinEntries,
    edScreenings,
    userPreferences,
  ])
    await db.delete(table).where(eq(table.userId, userId));
  await revokeConsent(db, userId);
}

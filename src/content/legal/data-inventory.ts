/**
 * Every kind of personal data the app handles, as the privacy policy describes it.
 * "columns" ties each entry to the database: tests/legal.test.ts fails when a column holds
 * something the policy does not mention. Why each legal basis was chosen: docs/juridico.md.
 */
export type DataItem = {
  what: string;
  why: string;
  basis: string;
  sensitive: boolean;
  columns: readonly string[];
};

export const DATA_INVENTORY: readonly DataItem[] = [
  {
    what: "E-mail e dados de entrada (senha ou código)",
    why: "Criar a sua conta e reconhecer você. Ficam só na Clerk, e a senha nunca passa pelo app.",
    basis: "Execução de contrato (LGPD, art. 7º, V)",
    sensitive: false,
    columns: [],
  },
  {
    what: "Endereço IP, cidade aproximada, navegador, aparelho e horários de entrada",
    why: "Manter a sessão aberta e barrar robôs e acessos indevidos. Ficam na Clerk.",
    basis: "Legítimo interesse na segurança da conta (LGPD, art. 7º, IX)",
    sensitive: false,
    columns: [],
  },
  {
    what: "Identificador da conta e data de criação",
    why: "Ligar os registros à pessoa certa, sem guardar nome nem e-mail no nosso banco.",
    basis: "Execução de contrato (LGPD, art. 7º, V)",
    sensitive: false,
    columns: ["users.clerk_user_id", "users.created_at"],
  },
  {
    what: "Confirmação de 18 anos ou mais, com a data",
    why: "O app é só para adultos. A bula traz regras diferentes para menores de idade, e o app não as mostra.",
    basis: "Execução de contrato (LGPD, art. 7º, V)",
    sensitive: false,
    columns: ["users.adult_confirmed_at"],
  },
  {
    what: "Histórico das suas autorizações e do aceite dos Termos: versão do texto, data em que deu e em que retirou",
    why: "Respeitar a sua escolha e provar que ela existiu, como a lei exige de nós.",
    basis: "Obrigação legal (LGPD, art. 7º, II, com o art. 8º, § 2º)",
    sensitive: false,
    columns: [
      "consents.purpose",
      "consents.text_version",
      "consents.granted_at",
      "consents.revoked_at",
    ],
  },
  {
    what: "Atividade da conta: cópia ou exclusão de dados e tentativas barradas, com data e hora",
    why: "Mostrar a você o que aconteceu na sua conta e investigar um acesso indevido. Não inclui dados de saúde.",
    basis: "Legítimo interesse na segurança da conta (LGPD, art. 7º, IX)",
    sensitive: false,
    columns: ["account_activity.event", "account_activity.created_at"],
  },
  {
    what: "Tratamento: medicamento, apresentação (caneta ou frasco) e data de início",
    why: "Mostrar o seu histórico e as datas ao lado das regras da bula.",
    basis: "Consentimento específico e destacado (LGPD, art. 11, I)",
    sensitive: true,
    columns: [
      "treatments.medication",
      "treatments.presentation",
      "treatments.started_on",
      "treatments.ended_on",
      "treatments.created_at",
    ],
  },
  {
    what: "Doses da sua receita e a data em que cada uma começou",
    why: "Contar as semanas em cada dose e já preencher o próximo registro.",
    basis: "Consentimento específico e destacado (LGPD, art. 11, I)",
    sensitive: true,
    columns: [
      "treatment_doses.dose_mg",
      "treatment_doses.started_on",
      "treatment_doses.created_at",
    ],
  },
  {
    what: "Aplicações: data, hora, dose, local do corpo e as observações que você escrever",
    why: "Mostrar a sua semana, o histórico e o rodízio dos locais.",
    basis: "Consentimento específico e destacado (LGPD, art. 11, I)",
    sensitive: true,
    columns: [
      "injections.injected_at",
      "injections.dose_mg",
      "injections.site",
      "injections.notes",
      "injections.created_at",
    ],
  },
  {
    what: "Se o Modo ED está ligado",
    why: "Esconder peso, números de proteína e sequências de dias para quem prefere não ver.",
    basis: "Consentimento específico e destacado (LGPD, art. 11, I)",
    sensitive: true,
    columns: ["user_preferences.ed_mode", "user_preferences.updated_at"],
  },
];

/** Tables created for the next phase. No screen writes to them, so the policy says so. */
export const TABLES_NOT_IN_USE = [
  "symptom_entries",
  "daily_checkins",
  "protein_entries",
  "ed_screenings",
] as const;

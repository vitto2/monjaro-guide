/**
 * Who offers the app, and the facts about the business that only that person knows. Shown in
 * the footer and in the legal pages. While a value is empty, the pages say [PREENCHER: ...].
 *
 * Never guess one of these. What each one is for: docs/juridico.md. This repository is public
 * and never forgets, so personal data comes from the environment (.env.local on a computer, the
 * variables of the hosting in production), not from this file. It is still shown on the pages.
 */
type Field = { label: string } & ({ variable: string } | { value: string });

const FIELDS = {
  name: { label: "nome completo ou razão social", variable: "OPERATOR_NAME" },
  taxId: { label: "número do CNPJ ou do CPF", variable: "OPERATOR_TAX_ID" },
  address: { label: "endereço físico", variable: "OPERATOR_ADDRESS" },
  contactEmail: { label: "e-mail de contato", variable: "OPERATOR_CONTACT_EMAIL" },
  privacyContact: {
    label: "nome completo e e-mail do encarregado de dados",
    variable: "OPERATOR_PRIVACY_CONTACT",
  },
  hosting: { label: "empresa e região da hospedagem", variable: "OPERATOR_HOSTING" },
  /** Neon restores up to 6 hours on Free and up to 7 days on Launch. Scale allows more: do not set it. */
  databaseHistory: { label: "prazo do plano contratado no Neon", value: "até 7 dias" },
  /** A promise of who offers the app. No fixed period was found in law for a free app. */
  closingNotice: { label: "prazo de aviso, em dias", value: "pelo menos 30 dias antes" },
} as const satisfies Record<string, Field>;

export type OperatorField = keyof typeof FIELDS;

const read = (field: Field) =>
  "value" in field ? field.value : process.env[field.variable]?.trim() || null;

/** What each empty field is, for "pnpm launch:check". */
export const missingOperatorFields = () =>
  Object.values<Field>(FIELDS).flatMap((field) =>
    read(field) === null && "variable" in field ? [`${field.variable} (${field.label})`] : [],
  );

export const PLACEHOLDER = /(\[PREENCHER: [^\]]+\])/;

export const operator = (field: OperatorField) =>
  read(FIELDS[field]) ?? `[PREENCHER: ${FIELDS[field].label}]`;

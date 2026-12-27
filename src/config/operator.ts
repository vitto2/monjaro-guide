/**
 * Who offers the app, and the facts about the business that only that person knows. Shown in
 * the footer and in the legal pages. While a value is null, the pages say [PREENCHER: ...].
 *
 * Never guess one of these. What each one is for: docs/juridico.md. This repository is public,
 * and so are the pages: do not write a home address or a CPF here without deciding to publish it.
 */
const FIELDS = {
  name: { label: "nome completo ou razão social", value: null },
  taxId: { label: "número do CNPJ ou do CPF", value: null },
  address: { label: "endereço físico", value: null },
  contactEmail: { label: "e-mail de contato", value: null },
  privacyContact: { label: "nome e e-mail de quem cuida da proteção de dados", value: null },
  hosting: { label: "empresa e região da hospedagem", value: null },
  transferMechanism: { label: "mecanismo definido com advogado", value: null },
  databaseHistory: { label: "prazo do plano contratado no Neon", value: null },
  inactiveAccounts: { label: "prazo para contas sem uso", value: null },
  consentProof: { label: "prazo definido com advogado, se houver", value: null },
  closingNotice: { label: "prazo de aviso, em dias", value: null },
} as const satisfies Record<string, { label: string; value: string | null }>;

export type OperatorField = keyof typeof FIELDS;

/** What each empty field is, for "pnpm launch:check". */
export const missingOperatorFields = () =>
  Object.entries(FIELDS)
    .filter(([, { value }]: [string, { value: string | null }]) => value === null)
    .map(([field, { label }]) => `${field} (${label})`);

export const PLACEHOLDER = /(\[PREENCHER: [^\]]+\])/;

export function operator(field: OperatorField): string {
  const { label, value }: { label: string; value: string | null } = FIELDS[field];
  return value ?? `[PREENCHER: ${label}]`;
}

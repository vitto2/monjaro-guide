import { TERMS } from "./terms";

/**
 * DRAFT until who offers the app reads and approves it (docs/juridico.md).
 * Changing any text requires a new version, which asks everyone for consent again.
 * tests/consent-text.test.ts fails if the text changes and the version does not.
 *
 * One version covers the three boxes of the first screen, all required: health data (LGPD,
 * art. 11, I), its access from abroad (art. 33, VIII) and the terms of use. That is how the
 * record of a version proves what each person accepted.
 */
export const HEALTH_CONSENT = {
  version: "2026-12-29.1-rascunho",
  label: "Autorizo o app a guardar e usar meus dados de saúde para as finalidades acima.",
  topics: [
    {
      title: "O que é guardado",
      text: "Apresentação do medicamento, doses que você informar, data, hora e local das aplicações, suas observações e se o Modo ED está ligado.",
    },
    {
      title: "Para que serve",
      text: "Mostrar o seu histórico, a sua semana e as datas ao lado das regras da bula. Nada é usado para publicidade nem vendido.",
    },
    {
      title: "Onde fica",
      text: "Em um banco de dados da empresa Neon, em São Paulo. A Clerk, empresa que cuida do login, não recebe esses dados.",
    },
    {
      title: "Como voltar atrás",
      text: "Você pode retirar as autorizações quando quiser, em Conta. O app para de registrar e de mostrar os dados, que ficam guardados até você excluir. Em Meus dados, você baixa uma cópia ou apaga tudo, de graça, mesmo sem autorização.",
    },
  ],
  transfer: {
    title: "Acesso de fora do Brasil",
    text: "Seus registros ficam guardados em São Paulo, mas a Neon e a empresa de hospedagem podem ter equipes e fornecedores em outros países, principalmente nos Estados Unidos. Eles podem acessar os sistemas para manter o app no ar, enquanto os registros existirem. As regras de proteção desses países podem ser diferentes das brasileiras.",
    label:
      "Autorizo também esse acesso de fora do Brasil aos meus dados de saúde, só para manter o app funcionando.",
  },
  terms: { version: TERMS.version, label: "Li e aceito os Termos de uso." },
} as const;

/**
 * DRAFT: a lawyer must review it before the app opens to the public.
 * Changing any text requires a new version, which asks everyone for consent again.
 * tests/consent-text.test.ts fails if the text changes and the version does not.
 */
export const HEALTH_CONSENT = {
  version: "2026-12-26.2-rascunho",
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
      text: "Você pode retirar a autorização quando quiser, em Conta. O app para de registrar e de mostrar os dados, que ficam guardados até você excluir. Em Meus dados, você baixa uma cópia ou apaga tudo, de graça, mesmo sem autorização.",
    },
  ],
} as const;

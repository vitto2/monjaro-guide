/** Single place for the product name, so renaming the app is a one-line change. */
export const APP = {
  name: "Dia da Caneta",
  description:
    "Acompanhe as aplicações, os sintomas e a rotina do seu tratamento semanal e leve um resumo para a consulta.",
} as const;

/** Private report on GitHub: only who runs the repository reads it. */
export const SECURITY_CONTACT = "https://github.com/vitto2/monjaro-guide/security/advisories/new";

export const ROUTES = {
  home: "/",
  emergency: "/emergencia",
  privacy: "/privacidade",
  terms: "/termos",
  cookies: "/cookies",
  accountDeleted: "/conta-excluida",
  signIn: "/entrar",
  signUp: "/cadastro",
  dashboard: "/painel",
  onboarding: "/painel/comecar",
  consent: "/painel/comecar?etapa=autorizacao",
  tour: "/painel/apresentacao",
  treatment: "/painel/tratamento",
  injections: "/painel/aplicacoes",
  newInjection: "/painel/aplicacoes/nova",
  guide: "/painel/guia",
  account: "/painel/conta",
  myData: "/painel/meus-dados",
  security: "/painel/seguranca",
} as const;

import { APP_LOGIN } from "./app-login";

/** Everything is in Portuguese: it is read by the person who will publish the app. */
export type LaunchFacts = {
  env: Record<string, string | undefined>;
  /** Labels of the facts about the business that are still empty. */
  missingOperatorFields: readonly string[];
  draftLegalTexts: readonly string[];
  draftClinicalItems: number;
};
export type LaunchProblem = { group: "Configuração" | "Textos"; text: string };

const isHttps = (value: string | undefined) =>
  value !== undefined && URL.canParse(value) && new URL(value).protocol === "https:";

/** What still stops the app from opening to the public. Never returns the value of a key. */
export function findLaunchProblems(facts: LaunchFacts): LaunchProblem[] {
  const { env } = facts;
  const database =
    env.DATABASE_URL && URL.canParse(env.DATABASE_URL) ? new URL(env.DATABASE_URL) : null;
  const checks: [LaunchProblem["group"], boolean, string][] = [
    [
      "Configuração",
      !!env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY?.startsWith("pk_live_"),
      "NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY precisa ser a de produção, que começa com pk_live_.",
    ],
    [
      "Configuração",
      !!env.CLERK_SECRET_KEY?.startsWith("sk_live_"),
      "CLERK_SECRET_KEY precisa ser a de produção, que começa com sk_live_.",
    ],
    [
      "Configuração",
      !!env.CLERK_WEBHOOK_SIGNING_SECRET?.startsWith("whsec_"),
      "CLERK_WEBHOOK_SIGNING_SECRET está vazia. Sem ela, uma conta apagada no Clerk deixa registros no banco.",
    ],
    ["Configuração", isHttps(env.APP_URL), "APP_URL precisa ser o endereço final, com https://."],
    [
      "Configuração",
      database?.username === APP_LOGIN,
      `DATABASE_URL precisa usar o usuário restrito (${APP_LOGIN}). Rode pnpm db:app-user.`,
    ],
    [
      "Configuração",
      !!database?.hostname.includes("-pooler.") && database.hostname.includes(".sa-east-1."),
      "DATABASE_URL precisa ser a conexão com pool do Neon em São Paulo.",
    ],
    [
      "Configuração",
      !env.DATABASE_URL_UNPOOLED,
      "DATABASE_URL_UNPOOLED não pode ir para a hospedagem: é o dono do banco.",
    ],
    [
      "Configuração",
      env.ALLOW_FICTIONAL_SEED !== "true",
      "ALLOW_FICTIONAL_SEED não pode ser true em produção.",
    ],
    ...facts.missingOperatorFields.map((label): [LaunchProblem["group"], boolean, string] => [
      "Textos",
      false,
      `Falta preencher ${label}.`,
    ]),
    ...facts.draftLegalTexts.map((title): [LaunchProblem["group"], boolean, string] => [
      "Textos",
      false,
      `Ainda é rascunho, falta a leitura e a aprovação de quem oferece o app: ${title}.`,
    ]),
    [
      "Textos",
      facts.draftClinicalItems === 0,
      `Itens clínicos sem revisão de um profissional de saúde: ${facts.draftClinicalItems}.`,
    ],
  ];
  return checks.filter(([, ok]) => !ok).map(([group, , text]) => ({ group, text }));
}

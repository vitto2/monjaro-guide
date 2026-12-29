import type { LegalText } from "./document";

export type CookieCategory = "essential" | "analytics" | "marketing";

export type CookieItem = {
  name: string;
  category: CookieCategory;
  provider: string;
  purpose: string;
  duration: string;
};

/**
 * Everything the app stores in the browser, checked in a real browser with Clerk's own code.
 * Clerk also writes copies of some names with a suffix, such as __session_a1b2c3. The consent banner appears by itself as soon as
 * this list has an item that is not essential. To add one: list it here, change the version
 * below, add "escolha-de-cookies" (the stored choice) as essential, and render its script inside <OptionalCookies>, never directly. The security policy
 * in src/lib/content-security-policy.ts also blocks any outside script until it is allowed there.
 */
export const COOKIES: readonly CookieItem[] = [
  {
    name: "__session",
    category: "essential",
    provider: "Clerk",
    purpose: "Prova ao app que você entrou na conta.",
    duration: "Renovado a cada minuto enquanto a conta estiver aberta",
  },
  {
    name: "__client_uat",
    category: "essential",
    provider: "Clerk",
    purpose: "Marca quando você entrou ou saiu, para o app saber se a sessão ainda vale.",
    duration: "Até sair da conta ou limpar o navegador",
  },
  {
    name: "clerk_active_context",
    category: "essential",
    provider: "Clerk",
    purpose: "Diz qual sessão está ativa neste navegador.",
    duration: "Até fechar o navegador",
  },
  {
    name: "__clerk_environment",
    category: "essential",
    provider: "Clerk",
    purpose: "Guarda as opções da tela de entrada, para ela abrir mais rápido. Não tem dados seus.",
    duration: "Até limpar o navegador",
  },
  {
    name: "__client",
    category: "essential",
    provider: "Clerk, no endereço da própria Clerk",
    purpose: "Mantém você conectado de uma visita para outra.",
    duration: "O tempo de sessão definido na Clerk",
  },
  {
    name: "_cfuvid",
    category: "essential",
    provider: "Cloudflare, a serviço da Clerk",
    purpose: "Diferencia pessoas de robôs na tela de entrada.",
    duration: "Até fechar o navegador",
  },
  {
    name: "Página de emergência",
    category: "essential",
    provider: "O próprio app",
    purpose: "Uma cópia da página de emergência, para abrir sem internet. Não tem dados seus.",
    duration: "Até limpar o navegador ou remover o app",
  },
];

export const COOKIE_CATEGORIES: Record<CookieCategory, { title: string; text: string }> = {
  essential: {
    title: "Essenciais",
    text: "Necessários para entrar na conta e manter o app seguro. Sem eles o app não funciona, por isso não há como desligar.",
  },
  analytics: {
    title: "Analíticos",
    text: "Servem para entender como as pessoas usam o app.",
  },
  marketing: {
    title: "Marketing",
    text: "Servem para publicidade e para mostrar anúncios em outros sites.",
  },
};

/** DRAFT until who offers the app reads and approves it (docs/juridico.md). */
export const COOKIE_POLICY: LegalText = {
  title: "Política de cookies",
  version: "2026-12-26.1-rascunho",
  summary: [
    "O app usa só o que é necessário para o login e a segurança.",
    "Não há cookies de análise de uso nem de publicidade, então não há nada para aceitar ou recusar.",
  ],
  sections: [
    {
      id: "o-que-sao",
      title: "O que são",
      blocks: [
        "Cookies são pequenos arquivos que um site guarda no seu navegador. Aqui, a palavra vale também para outras formas de guardar informação no aparelho.",
        "As páginas públicas, como o início e a emergência, não usam cookies. Os de login só aparecem quando você abre as páginas de entrar, criar conta ou os seus registros.",
      ],
    },
    {
      id: "escolha",
      title: "Se isso mudar",
      blocks: [
        "Se um dia o app usar algo que não seja essencial, ele fica desligado até você escolher. Um aviso vai oferecer aceitar todos, recusar os não essenciais ou personalizar. Continuar navegando não conta como aceite, e você poderá mudar de ideia nesta página.",
      ],
    },
    {
      id: "apagar",
      title: "Como apagar",
      blocks: [
        "Sair da conta encerra a sessão. Nas configurações do navegador, você também pode apagar os dados deste site. Depois disso, será preciso entrar de novo.",
      ],
    },
  ],
};

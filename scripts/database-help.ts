/** Messages for the person running the commands, so they are in Portuguese. Never include the address: it has the password. */

/** Returns what is wrong with DATABASE_URL_UNPOOLED, or null when it looks usable. */
export function findAddressProblem(url: string | undefined): string | null {
  if (!url) {
    return "DATABASE_URL_UNPOOLED está vazia. Confira se o arquivo .env.local existe na pasta do projeto e se está salvo.";
  }
  let host: string;
  try {
    host = new URL(url).hostname;
  } catch {
    return "DATABASE_URL_UNPOOLED não parece um endereço de banco. Copie de novo no Neon, em Connect.";
  }
  if (host.startsWith("host.")) {
    return "DATABASE_URL_UNPOOLED ainda tem o valor de exemplo. Troque pelo endereço do seu projeto no Neon.";
  }
  if (host.includes("-pooler.")) {
    return 'DATABASE_URL_UNPOOLED está com o endereço de pool. No Neon, em Connect, desligue "Connection pooling" e copie o outro endereço.';
  }
  return null;
}

const EXPLANATIONS: Record<string, string> = {
  ENOTFOUND: "O endereço do banco não foi encontrado. Confira se copiou inteiro e se há internet.",
  EAI_AGAIN: "O endereço do banco não foi encontrado. Confira se há internet.",
  ECONNREFUSED: "O banco recusou a conexão. Confira o endereço.",
  ETIMEDOUT:
    "O banco não respondeu. Redes de empresa costumam bloquear a porta 5432: tente outra rede, como a do celular.",
  SELF_SIGNED_CERT_IN_CHAIN:
    "A rede está interceptando a conexão segura, comum em redes de empresa. Tente outra rede.",
  "28P01": "Usuário ou senha incorretos. Copie o endereço de novo no Neon.",
  "3D000": "Esse banco não existe no projeto. Copie o endereço de novo no Neon.",
};

/** Walks through wrapped errors until it finds a code it can explain. */
export function explainDatabaseError(error: unknown): string {
  let current: unknown = error;
  let firstCode: string | undefined;
  while (typeof current === "object" && current !== null) {
    const { code, cause, message } = current as Partial<
      Record<"code" | "cause" | "message", unknown>
    >;
    // The driver gives no code when it gives up waiting.
    if (typeof message === "string" && /timeout/i.test(message) && !code) {
      return `${EXPLANATIONS.ETIMEDOUT} (código ETIMEDOUT)`;
    }
    if (typeof code === "string") {
      if (EXPLANATIONS[code]) return `${EXPLANATIONS[code]} (código ${code})`;
      firstCode ??= code;
    }
    current = cause;
  }
  return `Erro inesperado no banco. Mande este código para o Claude: ${firstCode ?? "sem código"}`;
}

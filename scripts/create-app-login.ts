import { randomBytes } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { createInterface } from "node:readline/promises";
import { parse } from "dotenv";
import { Client } from "pg";
import { withVerifiedTls } from "../src/server/db/connection";
import {
  APP_LOGIN,
  appLoginStatements,
  isSameDatabase,
  replaceDatabaseUrl,
  withAppLogin,
} from "./app-login";
import { explainDatabaseError, findAddressProblem } from "./database-help";

/*
 * Creates the restricted database user and puts it in DATABASE_URL. The owner stays in
 * DATABASE_URL_UNPOOLED, which only the migrations use. Run again to change the password.
 */
const FILE = ".env.local";

class Explained extends Error {}

async function connect<T>(address: string, run: (client: Client) => Promise<T>): Promise<T> {
  const client = new Client({
    connectionString: withVerifiedTls(address),
    connectionTimeoutMillis: 15_000,
  });
  client.on("error", () => {});
  try {
    await client.connect();
    return await run(client);
  } finally {
    await client.end().catch(() => {});
  }
}

const has = async (client: Client, query: string, values: string[]) =>
  ((await client.query(query, values)).rowCount ?? 0) > 0;

/** Proves, with the new user, that the app will work and that the extra power is gone. */
async function check(client: Client) {
  await client.query("begin");
  await client.query("select set_config('role', 'app_user', true)");
  await client.query("select count(*) from users");
  await client.query("rollback");
  const refused = await client.query("select count(*) from users").then(
    () => false,
    (error: { code?: string }) => error.code === "42501",
  );
  if (!refused) throw new Explained("O usuário novo ficou com acesso demais. Nada foi trocado.");
}

async function checkWithRetry(address: string) {
  // A new user can take a few seconds to be accepted by the connection pool.
  for (let attempt = 1; ; attempt++) {
    try {
      return await connect(address, check);
    } catch (error) {
      if (error instanceof Explained || attempt === 5) throw error;
      await new Promise((resolve) => setTimeout(resolve, 2_000));
    }
  }
}

async function main() {
  let file: string;
  try {
    file = readFileSync(FILE, "utf8");
  } catch {
    throw new Explained(`Não achei o arquivo ${FILE}. Rode este comando na pasta do projeto.`);
  }
  const { DATABASE_URL: pooled, DATABASE_URL_UNPOOLED: direct } = parse(file);
  const problem = findAddressProblem(direct);
  if (problem) throw new Explained(problem);
  if (!pooled || !URL.canParse(pooled) || !isSameDatabase(pooled, direct ?? ""))
    throw new Explained(
      "DATABASE_URL e DATABASE_URL_UNPOOLED precisam ser do mesmo banco. Confira os dois no Neon, em Connect.",
    );

  console.log(`O que este comando faz:
  1. Cria no banco o usuário "${APP_LOGIN}", que não apaga nem altera tabelas. Se ele já existe, troca a senha.
  2. Testa esse usuário.
  3. Troca a linha DATABASE_URL do ${FILE} para o app usar esse usuário.
Não muda tabelas nem registros. O dono do banco continua em DATABASE_URL_UNPOOLED, só para o db:migrate.
`);
  const prompt = createInterface({ input: process.stdin, output: process.stdout });
  const reply = await prompt.question("Digite sim para continuar: ");
  prompt.close();
  if (reply.trim().toLowerCase() !== "sim") return console.log("Cancelado. Nada mudou.");

  const password = randomBytes(32).toString("base64url");
  await connect(direct ?? "", async (client) => {
    const ready = "select 1 from pg_policies where policyname = $1";
    if (!(await has(client, ready, ["users_own_sign_in"])))
      throw new Explained("Falta atualizar o banco. Rode pnpm db:migrate e depois este comando.");
    const exists = await has(client, "select 1 from pg_roles where rolname = $1", [APP_LOGIN]);
    for (const statement of appLoginStatements(password, exists)) await client.query(statement);
  });

  const address = withAppLogin(pooled, password);
  await checkWithRetry(address);
  writeFileSync(FILE, replaceDatabaseUrl(file, address));
  console.log("Pronto. O app agora usa o usuário restrito. Reinicie o pnpm dev.");
}

main().catch((error: unknown) => {
  // Never print the original error: it can carry the address or the password.
  const reason = error instanceof Explained ? error.message : explainDatabaseError(error);
  console.error(`Não deu certo: ${reason}`);
  process.exitCode = 1;
});

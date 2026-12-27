# Dia da Caneta

PWA em português para adultos em tratamento com tirzepatida. Registra o dia a dia do tratamento e gera um resumo para a consulta. Não faz diagnóstico, não prescreve e não sugere dose.

**Estado atual:** preparando o primeiro lançamento, para um grupo pequeno (`docs/lancamento.md`). Dá para criar conta, autorizar o uso dos dados, registrar tratamento e aplicações e ver as regras da bula. Sintomas, fome, proteína e relatório chegam depois do lançamento. O conteúdo clínico e os textos legais são rascunhos: **não publique antes da revisão**.

## O que você precisa

- [Node.js](https://nodejs.org) 22.12 ou superior
- pnpm 10: `corepack enable pnpm` ou `npm install -g pnpm@10`
- Conta no [Clerk](https://clerk.com) (login) e no [Neon](https://neon.com) (banco)

## Como rodar

1. Instale as dependências:

   ```bash
   pnpm install
   ```

2. Crie o arquivo de chaves. Ele fica só na sua máquina:

   ```bash
   cp .env.example .env.local
   ```

3. **Clerk:** crie um aplicativo com login **somente por e-mail** e copie as duas chaves para o `.env.local`.

4. **Neon:** crie um projeto na região **AWS South America (São Paulo)** e copie os dois endereços de conexão: com "Connection pooling" ligado para `DATABASE_URL` e desligado para `DATABASE_URL_UNPOOLED`. Troque `sslmode=require` por `sslmode=verify-full`.

5. Crie as tabelas e abra o app:

   ```bash
   pnpm db:migrate
   pnpm db:app-user
   pnpm dev
   ```

   O `db:app-user` cria no banco um usuário que não apaga nem altera tabelas e o coloca na `DATABASE_URL`. Ele explica o que vai fazer e só continua se você digitar `sim`.

   Acesse <http://localhost:3000>.

   Para abrir no celular, na mesma rede Wi-Fi, use o endereço `Network` que o `pnpm dev` mostra. Se o endereço do computador mudar, reinicie o `pnpm dev`.

Sem as chaves, as páginas públicas funcionam (início, emergência, privacidade e termos), mas entrar e o painel não.

## Variáveis de ambiente

| Variável                            | Para que serve                                                 |
| ----------------------------------- | -------------------------------------------------------------- |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Identifica o app no Clerk. Pode aparecer no navegador          |
| `CLERK_SECRET_KEY`                  | Chave secreta do Clerk. Só no servidor                         |
| `CLERK_WEBHOOK_SIGNING_SECRET`      | Confere os avisos do Clerk. Só no app publicado                |
| `APP_URL`                           | Endereço final do app. Obrigatória com chaves de produção      |
| `DATABASE_URL`                      | Banco pela conexão com pool. Usada pelo app                    |
| `DATABASE_URL_UNPOOLED`             | Banco pela conexão direta. Usada por migrations e pelo seed    |
| `ALLOW_FICTIONAL_SEED`              | Permite gravar dados fictícios. Só em banco de desenvolvimento |
| `NEXT_TELEMETRY_DISABLED`           | Desliga o envio de estatísticas do Next.js                     |

## Comandos

| Comando             | O que faz                                                        |
| ------------------- | ---------------------------------------------------------------- |
| `pnpm dev`          | Abre o app em modo de desenvolvimento                            |
| `pnpm build`        | Gera a versão de produção                                        |
| `pnpm start`        | Roda a versão de produção (necessário para testar offline)       |
| `pnpm lint`         | Confere regras de código e formatação                            |
| `pnpm format`       | Corrige a formatação                                             |
| `pnpm typecheck`    | Confere os tipos do TypeScript                                   |
| `pnpm test`         | Roda os testes. Usa um banco em memória, sem precisar do Neon    |
| `pnpm db:generate`  | Cria uma migration depois de mudar `src/server/db/schema.ts`     |
| `pnpm db:migrate`   | Aplica as migrations no banco                                    |
| `pnpm db:app-user`  | Cria o usuário restrito do banco ou troca a senha dele           |
| `pnpm launch:check` | Lista o que ainda impede abrir o app ao público                  |
| `pnpm db:seed`      | Grava uma pessoa fictícia. Apaga e recria essa pessoa a cada vez |

## Testar como app instalado e offline

1. Rode `pnpm build` e `pnpm start`.
2. No Chrome, use a opção de instalar na barra de endereço.
3. Abra `/emergencia`, desligue a internet e abra de novo: a página continua funcionando.

## Documentação

- [CLAUDE.md](CLAUDE.md): regras do projeto
- [docs/PRD.md](docs/PRD.md) e [docs/roadmap.md](docs/roadmap.md): escopo e fases
- [docs/seguranca.md](docs/seguranca.md): proteções, contas e plano de incidente
- [docs/seguranca-clinica.md](docs/seguranca-clinica.md): fontes e revisão do conteúdo clínico
- [docs/lgpd.md](docs/lgpd.md) e [docs/modelo-de-dados.md](docs/modelo-de-dados.md): dados pessoais e tabelas
- [docs/design-system.md](docs/design-system.md): cores, tipografia e componentes

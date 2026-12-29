# CLAUDE.md

PWA em pt-BR para adultos em tratamento com tirzepatida: registra aplicações, sintomas, fome e proteína, mostra as regras da bula e gera um relatório para a consulta. Nome: **Dia da Caneta** (falta pesquisa no INPI).

**Momento atual: preparar o primeiro lançamento, só com tratamento e aplicações, para um grupo pequeno** (`docs/lancamento.md`). A Fase 3 vem depois e não começa sem aprovação explícita. Ver `docs/roadmap.md`.

## Leia antes de mexer

| Assunto | Arquivo |
|---|---|
| Escopo e critérios de aceite | `docs/PRD.md` |
| Texto clínico, sintomas, Modo ED | `docs/seguranca-clinica.md` |
| Dados pessoais e consentimento | `docs/lgpd.md` |
| Relatório de impacto (RIPD) | `docs/ripd.md` |
| Domínio e marca | `docs/dominio.md` |
| Termos, identificação, pagamentos, cookies | `docs/juridico.md` |
| Proteções, tabela nova, incidentes | `docs/seguranca.md` |
| Tabelas e relações | `docs/modelo-de-dados.md` |
| Cores, tipografia, componentes, voz | `docs/design-system.md` |
| Por que o visual é assim | `docs/pesquisa-ui.md` |
| Fases e pré-requisitos | `docs/roadmap.md` |
| Etapas e critérios do lançamento | `docs/lancamento.md` |
| Público, concorrentes, provas, aprendizados | `docs/contexto-do-negocio.md` |

## Skills: consulte antes de decidir

Antes de toda decisão de produto, tela, texto, preço, divulgação ou lançamento, veja se uma skill ajuda. Se ajudar, abra só a seção necessária e diga ao usuário qual método usou. Se não ajudar, siga sem ela.

| Decisão sobre | Skill |
|---|---|
| Tela, componente, texto de interface, relatório, diagrama (**sempre**) | `ui-ux` |
| Visual novo ou refeito: referência e rascunho antes do código | `design-com-referencias` |
| Página inicial, post, pauta, anúncio, vídeo | `marketing` |
| O que oferecer, preço, posicionamento, lançamento, escolha difícil | `estrategia` |
| Usuários, concorrentes, o que se diz sobre um tema | `pesquisa` |
| Cadastro, conversão, e-mail, venda a clínicas, medição | `funil` |

Cada skill começa com "NESTE PROJETO". **As regras de segurança e LGPD abaixo vencem qualquer método**, mesmo que ele prometa mais resultado.

## Regras de segurança (não negociáveis)

1. O app não diagnostica, não prescreve e **nunca sugere aumentar ou reduzir dose**. A dose é a que a pessoa informa a partir da receita.
2. Conteúdo clínico vem da bula oficial, com fonte e status. **Nunca complete de memória.** Se falta informação, registre a lacuna.
3. Item em rascunho mostra "conteúdo em revisão". Só um profissional de saúde identificado muda para "revisado". O Claude nunca faz essa mudança por conta própria.
4. **Sem triagem:** o app registra sintomas e não os interpreta. Mostra sempre os mesmos sinais de alerta da bula e a emergência, qualquer que seja o registro. Na dúvida, procurar atendimento. Nunca "está tudo bem".
5. `/emergencia` é pública, gratuita, funciona offline e não depende de login nem banco. SAMU (192) em destaque.
6. Modo ED esconde peso, números de proteína e sequências de dias em toda tela e no relatório, com teste automatizado.
7. Perguntas do SCOFF não entram no repositório sem autorização escrita dos autores.

## LGPD

1. Dado de saúde só é gravado com consentimento ativo, específico e versionado.
2. Coleta mínima. Campo novo exige finalidade em `docs/lgpd.md` antes do código. Sem CPF, documentos ou peso no MVP.
3. Dado de saúde nunca vai para log, URL, mensagem de erro, analytics ou metadados do Clerk.
4. Toda consulta filtra pelo usuário da sessão, no servidor. Nunca aceite `userId` vindo do cliente. Dado de saúde só por `withHealthConsent()` ou `withTreatment()`, que conferem o consentimento e ativam o isolamento por linha do banco.
5. Toda tabela com dado pessoal tem `user_id` e exclusão em cascata.
6. O service worker guarda só o shell e `/emergencia`.
7. Textos jurídicos ficam em rascunho até quem oferece o app ler e aprovar por escrito (sem advogado, decisão de 29/12/2026). O Claude nunca aprova por conta própria.

## Stack

Next.js 16 (App Router), React 19, TypeScript estrito, Tailwind CSS 4, Clerk 7, PostgreSQL no Neon (São Paulo), Drizzle ORM com `pg`, Zod 4, Vitest, pnpm, Node 22 ou superior.

Versões presas de propósito. Não atualize sem checar a compatibilidade:

- **TypeScript 6.0**: o `typescript-eslint`, usado pelo `eslint-config-next`, ainda não aceita TypeScript 7.
- **Drizzle 0.45**: a 1.0 ainda é candidata, e a documentação oficial já mostra a sintaxe dela.

Antes de usar API de Next.js, Clerk, Drizzle ou Neon, **confira a documentação oficial**. A do Next instalado está em `node_modules/next/dist/docs/`. Já sabemos que:

- `middleware.ts` virou `proxy.ts` no Next 16;
- `createRouteMatcher()` do Clerk está descontinuado: proteja no recurso, com `auth.protect()`;
- migrations usam a conexão direta do Neon; o app usa a conexão com pool.

## Comandos

```bash
pnpm install
pnpm dev          # desenvolvimento
pnpm lint         # ESLint e Prettier; pnpm format corrige a formatação
pnpm typecheck
pnpm test
pnpm build        # build de produção
pnpm start
pnpm db:generate  # cria migration a partir do schema
pnpm db:migrate   # aplica migrations
pnpm db:app-user  # cria o usuário restrito do banco e troca a DATABASE_URL
pnpm launch:check # lista o que impede abrir ao público
pnpm db:seed      # dados fictícios, só em desenvolvimento
```

## Arquitetura

```text
src/app/        rotas; públicas fora do ClerkProvider
src/components/ componentes de interface
src/config/     nome do app, constantes e dados de quem oferece o app
src/content/    conteúdo clínico, consentimento e textos jurídicos, versionados
src/lib/        funções puras (datas, prazos da bula, validação, Modo ED)
src/server/     sessão, banco e consultas; única porta para o Drizzle
src/proxy.ts    prepara a sessão do Clerk; não protege rota nenhuma
drizzle/        migrations geradas; não edite as já aplicadas
public/sw.js    service worker próprio, com lista do que pode ser guardado
```

- Página ou ação privada começa com `await auth.protect()` (o lint cobra) e lê a pessoa com `requireCurrentUser()`.
- Rota privada nova entra no `matcher` de `src/proxy.ts` e na exceção da CSP em `next.config.ts` (um teste cobra). Se faltar no `matcher`, ela falha fechada.
- Link entre página pública e página de conta usa `<a>`: cada grupo tem a sua CSP.
- Script, imagem ou serviço externo é barrado pela CSP. Não afrouxe `src/lib/content-security-policy.ts` sem motivo registrado.
- Links para `/emergencia` usam `<a>`, não `<Link>`: só assim abrem offline.
- Entradas do cliente passam por Zod no servidor: `parseForm()` nas ações, `ActionForm` nas telas.
- Mudou o texto do consentimento, mudou a versão: todo mundo autoriza de novo (um teste cobra).
- Coluna nova, cookie novo ou empresa nova entram em `src/content/legal/` na mesma mudança (testes cobram os dois primeiros).
- Faltou um dado de quem oferece o app? Fica `[PREENCHER]` na tela; os dados vêm das variáveis `OPERATOR_*`, nunca do código. Nunca invente.
- Texto da bula é citação literal em `src/content/clinical/`. Confira palavra por palavra com o PDF.
- Datas de calendário em America/Sao_Paulo. Prazos da bula em horas, com teste no limite exato.
- Regras de negócio são funções puras, testáveis sem banco nem navegador.

## Convenções

- Código, nomes de arquivo de código e commits em inglês. Interface, rotas e `docs/` em pt-BR.
- Commits pequenos, em Conventional Commits, em branch de feature.
- Push só na branch autorizada pelo usuário. Sem PR e sem mexer na `main` sem pedido.
- O usuário está aprendendo: explique cada decisão importante em 2 ou 3 frases, dizendo o que foi escolhido e por quê.
- Mudança de escopo: pergunte antes.
- Ao fim de cada fase, pare e mostre: o que foi feito, decisões, riscos e até 3 perguntas.

## Pronto significa

Lint, typecheck, testes e build passando; textos em pt-BR; conteúdo clínico com fonte e status; interface conferida em 375, 768, 1024 e 1440 px e por teclado; nenhum segredo no repositório.

## Nunca

- Usar marca de medicamento no nome, domínio, ícone ou texto de divulgação. Só na citação da fonte.
- Commitar segredos, dados reais ou PDFs de bula.
- Contratar serviço por onde passe dado de saúde sem ler se o contrato aceita dado sensível.
- Adicionar analytics, publicidade ou SDK de terceiros.
- Guardar resposta com dado pessoal em cache.
- Criar metas de peso, contagem de calorias, sequências, medalhas ou linguagem de culpa.
- Cobrar por emergência, sinais de alerta, Modo ED, exportação ou exclusão de dados.
- Pular, desativar ou afrouxar teste para o CI passar.

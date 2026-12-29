# Segurança

Como protegemos os dados, o que falta e o que fazer se algo der errado. Referências: [OWASP Top 10:2025](https://owasp.org/Top10/2025/), [OWASP ASVS 5.0](https://owasp.org/www-project-application-security-verification-standard/) e a documentação oficial de Next.js, Clerk, Neon, pnpm e GitHub. Isto é um guia de trabalho, não um certificado: antes do lançamento, contrate um teste de invasão independente.

## O que já está no código

| Risco (OWASP 2025) | Proteção | Onde |
|---|---|---|
| A01 Ver dados de outra pessoa | Checagem de login em cada página (o lint cobra), usuário sempre da sessão e **isolamento por linha no banco** | `src/server/auth/`, `src/server/db/as-user.ts` |
| A02 Configuração insegura | CSP, HSTS, bloqueio de iframe, permissões do aparelho negadas, endpoint de imagens desligado | `next.config.ts`, `src/lib/content-security-policy.ts` |
| A03 Pacote adulterado | Versões travadas, espera de 1 dia, scripts de instalação bloqueados, auditoria semanal, ações do CI presas a um commit | `pnpm-workspace.yaml`, `.github/` |
| A04 Criptografia | Conexão com o banco sempre verificada (`verify-full`), mesmo que o endereço peça menos | `src/server/db/connection.ts` |
| A05 Injeção | Consultas parametrizadas do Drizzle, Zod nas entradas, CSP contra script injetado | `src/server/`, `src/proxy.ts` |
| A06 Abuso | Até 120 registros por hora em cada conta | `src/server/records/limits.ts` |
| A07 Login | Clerk: senha nunca passa pelo app; bloqueio por tentativas e proteção contra robôs ligados por padrão | painel do Clerk |
| A07 Sessão roubada | Baixar ou excluir dados pede login confirmado nos últimos 10 minutos, conferido no servidor | `src/app/(account)/painel/meus-dados/actions.ts` |
| A07 Sessão de outro site | Com `APP_URL`, só vale a sessão criada no endereço do app. Com chaves de produção, as contas não abrem sem ela | `src/lib/app-origin.ts` |
| A08 Conta apagada no Clerk | O Clerk avisa, com assinatura conferida, e os registros somem do banco | `src/app/api/webhooks/clerk/` |
| A08 Integridade | Migrations versionadas, CodeQL a cada envio | `drizzle/`, `.github/workflows/security.yml` |
| A07 Conta da pessoa | Trocar e-mail, ver e encerrar aparelhos e ligar a segunda etapa, quando ela estiver ativa no Clerk | `/painel/seguranca` |
| A09 Eventos de segurança | Uma linha no log por cópia, exclusão, tentativa em registro de outra pessoa, limite atingido ou aviso falso, sem dizer de quem | `src/server/security-log.ts` |
| A09 Histórico por conta | Os mesmos eventos ficam no banco por 6 meses, e a pessoa vê os dela em Login e segurança. Mostra de qual conta partiu uma tentativa, o que ajuda a investigar um incidente | `src/server/records/activity.ts` |
| A09 e A10 Logs e erros | Erro de banco perde os valores antes de ir para o log; a tela nunca mostra o erro | `src/server/db/safe-error.ts` |

### Isolamento por linha

As consultas a registros pessoais passam por `withCurrentUser()`. Ela troca para o papel `app_user`, que só enxerga as linhas daquela pessoa. Se uma consulta esquecer o filtro, o banco não devolve nada de mais ninguém.

O app entra no banco como `dia_da_caneta_app`, um usuário que sozinho não lê nem apaga nada: só pode trocar para `app_user`. Quem cria esse usuário é o `pnpm db:app-user`, que também troca a linha `DATABASE_URL`. O dono do banco fica só em `DATABASE_URL_UNPOOLED`, para as migrations. **Não coloque o endereço do dono na hospedagem.** Rodar o comando de novo troca a senha: se a hospedagem usa o mesmo banco, atualize lá também.

**Limite:** protege contra erro nosso e impede apagar ou alterar tabelas. Quem roubar a senha do app ainda consegue ler registros, se souber o identificador de cada pessoa. Senha vazada se troca na hora.

### Tabela nova

1. `user_id` com exclusão em cascata e `ownRows(...)` no schema.
2. `GRANT` mínimo para `app_user`, escrito à mão na migration.
3. `tests/data-isolation.test.ts` falha se faltar um dos dois.

## Contas de quem administra

A forma mais fácil de invadir o app é entrar na conta de quem cuida dele.

- [ ] Verificação em duas etapas no GitHub, Clerk, Neon, hospedagem e **no e-mail** usado nelas
- [ ] Senha única em cada serviço, em um gerenciador de senhas
- [ ] GitHub, em Settings > Advanced Security: ligar Dependabot alerts, Secret protection com Push protection e Private vulnerability reporting
- [ ] GitHub, em Settings > Rules: proteger a `main` contra envio forçado e exigir os testes

## Antes de abrir ao público

`pnpm launch:check` confere as chaves, os textos e os dados que faltam, e falha enquanto houver pendência. Na hospedagem, use `pnpm launch:check && pnpm build` como comando de build de produção: assim uma versão incompleta não vai ao ar.

- [ ] Chaves e bancos de produção separados dos de desenvolvimento
- [ ] `APP_URL` na hospedagem com o endereço final ([Clerk](https://clerk.com/docs/guides/development/deployment/production))
- [ ] Clerk, em Webhooks: criar um endpoint para `https://SEU-ENDERECO/api/webhooks/clerk`, só com o evento `user.deleted`, e guardar o Signing Secret em `CLERK_WEBHOOK_SIGNING_SECRET`
- [ ] Clerk, em Protect > [Sign-in security](https://clerk.com/docs/guides/protect/user-enumeration-protection): conferir bloqueio em 10 tentativas e mudar "User enumeration" para **Strict**. No padrão, a tela de entrada diz se um e-mail tem conta, e ter conta aqui já sugere um tratamento
- [ ] Clerk, em Sessions: ligar o tempo máximo sem uso, que vem desligado
- [ ] Clerk: login social desligado e "Allow users to delete their accounts" desligado; quem exclui é o app, em Meus dados
- [ ] Clerk Pro, se for oferecer a verificação em duas etapas: em Multi-factor, ligar aplicativo autenticador e códigos de reserva. Nas chaves de teste ela funciona de graça
- [ ] Guardar os registros de acesso por tempo suficiente: a Fly.io guarda 7 dias, com cópia de 30, e o Clerk Pro, 7. O Marco Civil pede 6 meses de quem tem CNPJ
- [ ] Limite de requisições por endereço na hospedagem. O limite por conta não segura muitas contas nem visitas sem login
- [ ] `pnpm db:app-user` rodado no banco de produção, e só esse endereço na hospedagem
- [ ] Neon pago: branch de produção protegida e restauração testada de verdade
- [ ] Tarefa diária que rode `SELECT forget_old_activity()`. Hoje a limpeza só acontece quando alguém gera um evento novo ou abre Login e segurança
- [ ] Alertas de erro e das linhas `"type":"security"` do log, sem dado de saúde
- [ ] Private vulnerability reporting ligado no GitHub: é o contato publicado em `/.well-known/security.txt`
- [ ] Teste de invasão independente

## Riscos aceitos

- **O cookie `__session` pode ser lido por script da página.** O Clerk funciona assim, porque renova a sessão no navegador. Compensamos com duração de 1 minuto, CSP com nonce nas telas da conta e login recente para baixar ou excluir dados.
- **`unsafe-inline` nas páginas públicas.** Elas são montadas no build, para a emergência abrir sem servidor e sem internet, e por isso não têm nonce. Não recebem texto de ninguém nem mostram dado pessoal. Rever se uma delas ganhar formulário.

## Se houver um incidente

1. **Conter.** Trocar as chaves: Neon (Reset password), Clerk (nova Secret Key) e hospedagem. Encerrar sessões no Clerk.
2. **Preservar.** Não apagar logs nem a tabela `account_activity`. Anotar data, hora e o que se sabe.
3. **Avaliar** quais dados e quantas pessoas, com o encarregado; se puder, com um advogado.
4. **Comunicar.** Com risco ou dano relevante, avisar a ANPD e as pessoas em **3 dias úteis** ([Resolução CD/ANPD 15/2024](https://www.gov.br/anpd/pt-br/canais_atendimento/agente-de-tratamento/comunicado-de-incidente-de-seguranca-cis)). Agente de pequeno porte tem prazo em dobro (Resolução 2/2022, art. 14), mas não se o tratamento for de alto risco. Conte sempre com 3 dias.
5. **Registrar** o incidente e guardar por no mínimo 5 anos, mesmo sem comunicação.

**Chave que apareceu em chat, foto ou commit é chave vazada.** Troque; apagar a mensagem não basta.

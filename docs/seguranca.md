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
| A08 Integridade | Migrations versionadas, CodeQL a cada envio | `drizzle/`, `.github/workflows/security.yml` |
| A09 e A10 Logs e erros | Erro de banco perde os valores antes de ir para o log; a tela nunca mostra o erro | `src/server/db/safe-error.ts` |

### Isolamento por linha

As consultas a registros pessoais passam por `withCurrentUser()`. Ela troca para o papel `app_user`, que só enxerga as linhas daquela pessoa. Se uma consulta esquecer o filtro, o banco não devolve nada de mais ninguém.

**Limite:** protege contra erro nosso, não contra quem roubar a senha do banco. Quem tem `DATABASE_URL` lê tudo.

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

- [ ] Chaves e bancos de produção separados dos de desenvolvimento
- [ ] `authorizedParties` no `src/proxy.ts` com o domínio final ([Clerk](https://clerk.com/docs/guides/development/deployment/production))
- [ ] Clerk, em Protect > [Sign-in security](https://clerk.com/docs/guides/protect/user-enumeration-protection): conferir bloqueio em 10 tentativas e mudar "User enumeration" para **Strict**. No padrão, a tela de entrada diz se um e-mail tem conta, e ter conta aqui já sugere um tratamento
- [ ] Clerk, em Sessions: ligar o tempo máximo sem uso, que vem desligado
- [ ] Clerk: login social desligado e exclusão de conta pelo próprio Clerk desligada, porque ela não apaga os registros do banco
- [ ] Limite de requisições por endereço na hospedagem. O limite por conta não segura muitas contas nem visitas sem login
- [ ] Usuário do banco só para o app, sem poder apagar tabelas. Hoje o app conecta como dono do banco
- [ ] Neon pago: branch de produção protegida e restauração testada de verdade
- [ ] Alertas de erro e de acesso fora do normal, sem dado de saúde
- [ ] Contato de segurança em `/.well-known/security.txt`
- [ ] Teste de invasão independente

## Se houver um incidente

1. **Conter.** Trocar as chaves: Neon (Reset password), Clerk (nova Secret Key) e hospedagem. Encerrar sessões no Clerk.
2. **Preservar.** Não apagar logs. Anotar data, hora e o que se sabe.
3. **Avaliar** quais dados e quantas pessoas, com advogado e encarregado.
4. **Comunicar.** Com risco ou dano relevante, avisar a ANPD e as pessoas em **3 dias úteis** ([Resolução CD/ANPD 15/2024](https://www.gov.br/anpd/pt-br/canais_atendimento/agente-de-tratamento/comunicado-de-incidente-de-seguranca-cis)). Agente de pequeno porte pode ter prazo em dobro: **confirmar com advogado**.
5. **Registrar** o incidente e guardar por no mínimo 5 anos, mesmo sem comunicação.

**Chave que apareceu em chat, foto ou commit é chave vazada.** Troque; apagar a mensagem não basta.

# Primeiro lançamento

Decidido em 27/12/2026: lançar **só tratamento e aplicações**, primeiro para um grupo pequeno. Método: skill `estrategia`, seção 17.

## Está pronto para lançar?

| Critério | Situação |
|---|---|
| **Simples:** faz uma coisa | Sim: registrar a semana da caneta e ler a bula ao lado |
| **Desejável:** a pessoa escolheria usar | Não sabemos. Só o grupo responde |
| **Completo:** a experiência inteira dessa coisa | No código, sim. Faltam a revisão dos textos, os dados de quem oferece e a hospedagem |

## Etapas

Só avance quando a etapa estiver cumprida. Não há datas, porque os maiores prazos são de outras pessoas: profissional de saúde e autores do SCOFF.

### 1. Você (agora)

No PC, com a sua conta e uma conta de teste.

- [ ] Banco atualizado e app usando o usuário restrito
- [ ] Registrar, corrigir e apagar; baixar os dados; excluir a conta de teste
- [ ] Repetir em um celular e com leitor de tela
- [ ] Nome pesquisado no INPI e domínio registrado (`docs/dominio.md`)

### 2. Grupo pequeno

Sugestão: 5 a 10 adultos com receita, convidados por você. **São dados reais de saúde: a LGPD vale igual, mesmo com poucas pessoas.** Antes do primeiro convite:

- [ ] `pnpm launch:check` sem pendências
- [ ] Textos jurídicos lidos e aprovados por quem oferece o app; textos clínicos revisados por profissional de saúde
- [ ] Encarregado de dados nomeado por escrito (`docs/juridico.md`)
- [ ] Contratos com Clerk, Neon e hospedagem; seção "Antes de abrir ao público" de `docs/seguranca.md`
- [ ] Decisão do profissional de saúde sobre convidar pessoas antes do SCOFF. O Modo ED aparece para todos no cadastro
- [ ] Clerk em **Invite-only**, em [Access mode](https://dashboard.clerk.com/~/user-authentication/access-mode): só cria conta quem recebeu [convite](https://clerk.com/docs/guides/users/inviting). O modo está em [todos os planos](https://clerk.com/pricing), inclusive o gratuito
- [ ] Testar o caminho do convite com um e-mail seu e ler o que aparece no assunto: ele não pode revelar o tratamento

**O que perguntar**, em conversa, sem gravar relato de saúde: o que você tentou fazer e não conseguiu? O que quase fez você desistir? O que ficou confuso na bula?

**Avança quando:** ninguém viu dado de outra pessoa, nenhum erro impediu registrar, e as dúvidas repetidas foram resolvidas.

### 3. Grupo maior

Convites aos poucos, ainda fechado. Antes: autorização do SCOFF-BR ou outro instrumento licenciado, e teste de invasão independente.

### 4. Aberto ao público

Todos os itens de "Antes de abrir ao público" em `docs/roadmap.md`. Divulgação com a skill `marketing`, conferida com as regras do `CLAUDE.md`.

## Dia de cada etapa

- **Antes:** testar a restauração do banco e a volta para a versão anterior.
- **No dia:** entrar com uma conta nova, registrar, exportar e excluir. Conferir a emergência sem internet.
- **Depois:** olhar os erros e os eventos de segurança todos os dias na primeira semana.

**Parar e recolher os convites** se alguém vir dado de outra pessoa, se um texto clínico estiver errado ou se registros sumirem. O plano de incidente está em `docs/seguranca.md`.

## O que fica de fora

Página de pré-lançamento com coleta de e-mail, contagem regressiva, vagas "acabando", Product Hunt e anúncio pago. O e-mail coletado seria dado pessoal novo, e pressa não combina com tratamento de saúde.

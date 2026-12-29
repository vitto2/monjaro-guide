# Roadmap

Cada fase só começa com a anterior aprovada e com os itens de "antes de começar" resolvidos.

## Fase 0: planejamento (concluída)

Documentos deste diretório e `CLAUDE.md`. Sem código de aplicação.

## Fase 1: bootstrap (concluída)

Projeto Next.js, PWA instalável, entrar e sair, banco com a primeira migration, páginas públicas (início, emergência, privacidade, termos), README e CI.

**Antes de começar:** aprovação da Fase 0. Para testar login e banco: contas no Clerk e no Neon (região São Paulo) e chaves no `.env.local`.

## Fase 2: cadastro, tratamento, aplicações e escalonamento (concluída, sem o rastreio)

Itens 1 a 4 do MVP, **sem o rastreio de transtorno alimentar**: ele espera a autorização dos autores. O Modo ED já pode ser ligado no cadastro e em Conta. O primeiro acesso abre com uma apresentação de três partes, antes da autorização.

**Pendências, que impedem abrir ao público:**
- autorização escrita para usar o SCOFF-BR, ou outro instrumento validado e licenciado;
- hospedagem definida (sugestão: Fly.io em São Paulo; motivo em `docs/juridico.md`);
- bulas de 2026 confirmadas no Bulário da Anvisa: as citações já foram conferidas com cópias, nas duas apresentações;
- textos jurídicos lidos e aprovados por quem oferece o app.

## Primeiro lançamento: tratamento e aplicações

Itens 1 a 4 e 9 do MVP, primeiro para um grupo pequeno de convidados. Vem **antes** da Fase 3, por decisão do usuário em 27/12/2026: uma coisa inteira e bem-feita ensina mais do que várias pela metade. Etapas e critérios em [lancamento.md](lancamento.md).

## Fase 3: sintomas, fome, proteína e relatório

Itens 5 a 8 do MVP, **sem triagem**. Só começa depois do primeiro lançamento e com aprovação do usuário.

**Por que sem triagem:** o [guia da Anvisa de outubro de 2026](https://www.gov.br/anvisa/pt-br/centraisdeconteudo/publicacoes/produtos-para-a-saude/manuais/p-r-software.pdf) diz que um app de lembrete com registro de sintomas, sem interpretação, não é dispositivo médico (itens 2.5 e 2.6). Já sugerir procurar um médico a partir dos sintomas registrados pode ser, e exige regularização.

**Antes de começar:**
- confirmação por escrito desse enquadramento, com especialista ou na própria Anvisa: os exemplos do guia são de outros medicamentos;
- sinais de alerta e textos de emergência aprovados por profissional de saúde;
- migration para retirar as colunas de triagem de `symptom_entries`, que nunca foram usadas pelo app. Mostrar antes ao usuário.

## Fase 4: lembretes e estoque

Lembretes por notificação, lote e validade. No iPhone, notificação exige o app instalado na tela de início e iOS 16.4 ou superior.

**Já entregue:** exportação e exclusão (item 9 do MVP) foram antecipadas na revisão de LGPD, porque o app já guarda dados de saúde.

## Fase 5: WhatsApp e painel para profissionais

**Antes de começar:** nova análise de LGPD. Compartilhar com terceiros exige consentimento próprio, e o WhatsApp entra como mais um subprocessador.

## Antes de abrir ao público, em qualquer fase

- [ ] Etapas de `docs/lancamento.md` cumpridas
- [ ] Pendências da Fase 2 resolvidas
- [ ] Conteúdo clínico com status "revisado"
- [ ] Política de privacidade, termos, cookies e autorização aprovados por quem oferece o app
- [x] Exportação e exclusão funcionando (falta testar com a conta real)
- [ ] Dados de quem oferece o app nas variáveis `OPERATOR_*` da hospedagem (`docs/juridico.md`)
- [ ] Contratos de tratamento de dados assinados com Clerk, Neon e hospedagem
- [ ] Banco sempre ligado: plano pago do Neon com "scale to zero" desligado, e hospedagem também em São Paulo
- [ ] `pnpm launch:check` sem pendências
- [ ] Listas de `docs/seguranca.md` concluídas, incluindo teste de invasão
- [ ] Nome pesquisado no INPI e domínio registrado (`docs/dominio.md`)

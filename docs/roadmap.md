# Roadmap

Cada fase só começa com a anterior aprovada e com os itens de "antes de começar" resolvidos.

## Fase 0: planejamento (concluída)

Documentos deste diretório e `CLAUDE.md`. Sem código de aplicação.

## Fase 1: bootstrap (concluída)

Projeto Next.js, PWA instalável, entrar e sair, banco com a primeira migration, páginas públicas (início, emergência, privacidade, termos), README e CI.

**Antes de começar:** aprovação da Fase 0. Para testar login e banco: contas no Clerk e no Neon (região São Paulo) e chaves no `.env.local`.

## Fase 2: cadastro, tratamento, aplicações e escalonamento (entregue, aguardando aprovação)

Itens 1 a 4 do MVP, **sem o rastreio de transtorno alimentar**: ele espera a autorização dos autores. O Modo ED já pode ser ligado no cadastro e em Conta. O primeiro acesso abre com uma apresentação de três partes, antes da autorização.

**Pendências, que impedem abrir ao público:**
- autorização escrita para usar o SCOFF-BR, ou outro instrumento validado e licenciado;
- hospedagem definida (sugestão: Vercel com funções em São Paulo);
- bula vigente conferida para dose, dose esquecida e intervalo entre doses, nas duas apresentações;
- textos de consentimento revisados por advogado.

## Fase 3: sintomas, triagem, fome, proteína e relatório

Itens 5 a 8 do MVP.

**Antes de começar:**
- **parecer regulatório:** a triagem pode fazer do app um software como dispositivo médico ([RDC 657/2022](https://antigo.anvisa.gov.br/documents/10181/5141677/RDC_657_2022_COMP.pdf/d2da154d-bd76-40ba-87ee-3d9baadb5dd3)), o que exigiria regularização. Um [guia jurídico](https://www.machadomeyer.com.br/images/ebooks/Regulacao_saude_Digital_2026.pdf) cita triagem de sintomas como exemplo. A Anvisa publicou novas [perguntas e respostas](https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2026/anvisa-publica-nova-versao-de-perguntas-e-respostas-sobre-software-como-dispositivo-medico) em dezembro de 2026. A resposta pode mudar o escopo;
- regras de triagem e textos de emergência aprovados por profissional de saúde.

## Fase 4: lembretes e estoque

Lembretes por notificação, lote e validade. No iPhone, notificação exige o app instalado na tela de início e iOS 16.4 ou superior.

**Já entregue:** exportação e exclusão (item 9 do MVP) foram antecipadas na revisão de LGPD, porque o app já guarda dados de saúde.

## Fase 5: WhatsApp e painel para profissionais

**Antes de começar:** nova análise de LGPD. Compartilhar com terceiros exige consentimento próprio, e o WhatsApp entra como mais um subprocessador.

## Antes de abrir ao público, em qualquer fase

- [ ] Pendências da Fase 2 resolvidas
- [ ] Conteúdo clínico com status "revisado"
- [ ] Política de privacidade e termos revisados por advogado
- [x] Exportação e exclusão funcionando (falta testar com a conta real)
- [ ] Dados de quem oferece o app preenchidos em `src/config/operator.ts` (`docs/juridico.md`)
- [ ] Contratos de tratamento de dados assinados com Clerk, Neon e hospedagem
- [ ] Banco sempre ligado: plano pago do Neon com "scale to zero" desligado, e hospedagem também em São Paulo
- [ ] Listas de `docs/seguranca.md` concluídas, incluindo teste de invasão
- [ ] Nome pesquisado no INPI

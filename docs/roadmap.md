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
- **decidir se a triagem fica.** O [guia da Anvisa de outubro de 2026](https://www.gov.br/anvisa/pt-br/centraisdeconteudo/publicacoes/produtos-para-a-saude/manuais/p-r-software.pdf) diz que um app de lembrete com registro de sintomas, sem interpretação, não é dispositivo médico (itens 2.5 e 2.6). Já sugerir procurar um médico a partir dos sintomas registrados pode ser, e exige regularização. **Recomendação:** registrar sem interpretar e mostrar sempre os mesmos sinais de alerta da bula e o acesso à emergência, qualquer que seja o registro. Os exemplos da Anvisa são de outros medicamentos: confirme por escrito com especialista ou na própria Anvisa;
- textos de emergência aprovados por profissional de saúde, e as regras de triagem, se ela ficar.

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
- [ ] `pnpm launch:check` sem pendências
- [ ] Listas de `docs/seguranca.md` concluídas, incluindo teste de invasão
- [ ] Nome pesquisado no INPI

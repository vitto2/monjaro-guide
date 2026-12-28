# Jurídico e transparência

> **Revisar com advogado.** Este guia organiza o que o app já faz e o que depende de você. Não é parecer jurídico.

## O que preencher

Tudo fica em `src/config/operator.ts` e aparece sozinho no rodapé e nos documentos. Enquanto falta, a tela mostra `[PREENCHER: ...]`.

| Informação | Quem define |
|---|---|
| Nome completo ou razão social | Você |
| CNPJ ou CPF | Você, depois de decidir sobre a formalização |
| Endereço físico | Você |
| E-mail de contato | Você; use um só do app, não o pessoal |
| Nome e e-mail de quem cuida da proteção de dados | Você, com advogado |
| Empresa e região da hospedagem | Você, ao contratar |
| Garantia para o acesso da Neon fora do Brasil | Advogado |

**Preenchido em 28/12/2026, confirme se concorda:** recuperação do banco em até 7 dias (não configure prazo maior no Neon) e aviso de pelo menos 30 dias antes de encerrar o app. Contas sem uso e prova da autorização descrevem o que o código faz hoje: nada é apagado sozinho, e nada é guardado depois da exclusão.

**Atenção:** o repositório e as páginas são públicos. Não publique CPF ou endereço de casa sem decidir isso com calma.

## Se você opera como pessoa física

- **Identificação.** O [Decreto 7.962/2013](https://www2.camara.leg.br/legin/fed/decret/2013/decreto-7962-15-marco-2013-775557-publicacaooriginal-139266-pe.html) (art. 2º) pede, em sites que oferecem contratos de consumo, nome, CPF ou CNPJ, endereço físico e eletrônico. Vale confirmar o alcance enquanto o app é gratuito; mostrar desde já é o caminho seguro.
- **LGPD.** Também vale para pessoa física quando há fim econômico. O regime simplificado da [Resolução CD/ANPD 2/2022](https://www.normasbrasil.com.br/norma/resolucao-2-2022_426801.html) inclui pessoas naturais e dispensa o encarregado, mas exige um canal de contato (art. 11). Ele **não vale para tratamento de alto risco** (arts. 3º e 4º), e dado de saúde em larga escala pode se encaixar. Não conte com a dispensa.
- **Consumidor.** O Código de Defesa do Consumidor vale para quem presta serviço com habitualidade, com ou sem CNPJ. Pessoa física responde com o próprio patrimônio.
- **Quando abrir CNPJ.** Converse com contador antes de cobrar a primeira assinatura: a cobrança habitual envolve nota fiscal e impostos. Fontes de contabilidade dizem que desenvolvimento de software não entra no MEI; **confirme no Portal do Empreendedor**. Um CNPJ também evita expor o CPF e pode separar o seu patrimônio, conforme o tipo de empresa.
- **O que muda com CNPJ.** O [Marco Civil](https://www2.camara.leg.br/legin/fed/lei/2014/lei-12965-23-abril-2014-778630-publicacaooriginal-143980-pl.html) (art. 15) obriga a pessoa jurídica que oferece app com fim econômico a guardar registros de acesso por 6 meses, em sigilo. Hoje o app não faz isso: resolver com a hospedagem.

## Hospedagem: por que não a Vercel

A sugestão antiga era a Vercel. **Foi retirada:** o [contrato de dados dela](https://vercel.com/legal/dpa), de 17/03/2026, proíbe o cliente de incluir dados sensíveis (anexo 1, item 6), e os registros deste app passam pela hospedagem.

| Opção | A favor | Contra |
|---|---|---|
| **Fly.io** (sugerida) | [Diz por escrito](https://fly.io/legal/security-questionnaire/) que não exclui nenhuma categoria, inclusive saúde (COMPLIANCE-19 e 27). São Paulo (`gru`). A partir de uns US$ 4 por mês; o preço varia por região | Registros técnicos copiados para os Estados Unidos por 30 dias; os do app não têm dado de saúde. Não assina cláusulas brasileiras. Pede linha de comando |
| AWS Amplify | São Paulo, liga direto no GitHub | Os [termos](https://aws.amazon.com/service-terms/) dizem que o limite de gasto não é para informação de saúde protegida. Cláusulas brasileiras não confirmadas |

## Promessas que dependem de você

Os documentos prometem isto, e o código não faz sozinho:

1. Responder pedidos sobre dados em até 15 dias (LGPD, art. 19).
2. Ajudar quem não conseguir trocar o e-mail sozinho, em Login e segurança.
3. Avisar pessoas e ANPD em caso de incidente (`docs/seguranca.md`).
4. Avisar antes de mudar os termos ou encerrar o app.
5. Manter o login **só por e-mail**. Com login social ligado no Clerk, a política fica errada.
6. Excluir contas sempre pelo app até o aviso do Clerk estar ligado (`docs/seguranca.md`). Antes disso, apagar só no painel do Clerk deixa os registros de saúde no banco.

## Pagamentos

Não existe pagamento, plano, assinatura nem dado de cartão no código. Antes de cobrar:

- [ ] Preço total, período, renovação e cancelamento visíveis antes da compra (Decreto 7.962, arts. 2º e 4º)
- [ ] Resumo do contrato, confirmação e cópia para guardar
- [ ] Cancelar tão fácil quanto assinar
- [ ] Desistência em 7 dias com devolução (CDC, art. 49; Decreto 7.962, art. 5º)
- [ ] Nunca cobrar por emergência, Modo ED, sinais de alerta, exportação ou exclusão
- [ ] Provedor de pagamento na política de privacidade e nos termos, em nova versão

## Cookies

Só há itens essenciais, listados em `src/content/legal/cookies.ts`. O aviso com aceitar todos, rejeitar e personalizar está pronto e aparece **sozinho** quando a lista ganha um item não essencial. Mostrar hoje daria a entender um rastreio que não existe.

Para incluir algo não essencial, o que hoje é proibido pelo `CLAUDE.md`: listar o item, mudar a versão, usar `<OptionalCookies>` e liberar o endereço na CSP. Os testes falham se um rastreador entrar por fora.

## Perguntas para o advogado

1. As bases legais de `src/content/legal/data-inventory.ts` estão certas?
2. O login nos Estados Unidos pode se apoiar no art. 33, IX, com o art. 7º, V, da [LGPD](https://www2.camara.leg.br/legin/fed/lei/2018/lei-13709-14-agosto-2018-787077-normaatualizada-pl.html)? E o acesso da Neon, que envolve dado de saúde e fica fora desse inciso? Nenhuma das duas traz as cláusulas-padrão da ANPD (Resolução CD/ANPD 19/2024).
3. Por quanto tempo guardar dados de quem retirou a autorização e não excluiu?
4. A autodeclaração de 18 anos basta diante do [ECA Digital](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/L15211.htm) (Lei 15.211/2025)? Ele alcança serviços de "acesso provável" por adolescentes, e a bula de 2026 tem indicação a partir de 10 anos. A proibição de autodeclaração (art. 9º, § 1º) é para conteúdo impróprio a menores.
5. O relatório de impacto em `docs/ripd.md` está completo?
6. O aceite dos termos precisa ser registrado, com versão e data? Hoje a tela de autorização só mostra o link, porque os termos são rascunho.

## Sem advogado por enquanto

A pesquisa acima usou leis, ANPD e contratos das empresas. **Ela não substitui a revisão**, e os textos continuam em rascunho. Caminhos de custo baixo, a confirmar na sua cidade: núcleo de prática jurídica de uma faculdade de Direito, Sebrae e uma consulta única, levando só as 6 perguntas e o relatório de impacto. A ANPD tem canal para dúvidas gerais, sem parecer sobre o caso.

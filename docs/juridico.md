# Jurídico e transparência

> Pesquisa em leis, normas da ANPD e contratos das empresas, feita em dezembro de 2026, **sem advogado**, por decisão do usuário. Não é parecer jurídico. Um texto sai de "rascunho" quando quem oferece o app lê e aprova.

## O que preencher

São variáveis de ambiente: no computador, em `.env.local`; em produção, na hospedagem. **Não ficam no código**, porque o repositório é público e guarda o histórico para sempre. Aparecem sozinhas no rodapé e nos documentos. Enquanto falta uma, a tela mostra `[PREENCHER: ...]`. As páginas públicas são montadas no build: a hospedagem precisa das variáveis **no build e na execução**.

| Variável | O que é |
|---|---|
| `OPERATOR_NAME` | Nome completo ou razão social |
| `OPERATOR_TAX_ID` | Como deve aparecer, por exemplo "CPF 000.000.000-00" |
| `OPERATOR_ADDRESS` | Endereço físico |
| `OPERATOR_CONTACT_EMAIL` | E-mail só do app, não o pessoal |
| `OPERATOR_PRIVACY_CONTACT` | Nome completo e e-mail do encarregado de dados |
| `OPERATOR_HOSTING` | Empresa, país e região, depois de contratar |

**Promessas em `src/config/operator.ts`, a confirmar por quem oferece o app:** recuperação do banco em até 7 dias (não configure prazo maior no Neon) e aviso de pelo menos 30 dias antes de encerrar o app. Não achei prazo legal para o aviso; 30 dias é uma escolha.

**Atenção:** as páginas são públicas. CPF e endereço de casa ficam visíveis para qualquer pessoa. Um CNPJ evita expor o CPF.

## Se você opera como pessoa física

- **Identificação.** O [Decreto 7.962/2013](https://www2.camara.leg.br/legin/fed/decret/2013/decreto-7962-15-marco-2013-775557-publicacaooriginal-139266-pe.html) (art. 2º) pede, em sites que oferecem contratos de consumo, nome, CPF ou CNPJ, endereço físico e eletrônico. Vale confirmar o alcance enquanto o app é gratuito; mostrar desde já é o caminho seguro.
- **LGPD.** Também vale para pessoa física quando há fim econômico. O regime simplificado da [Resolução CD/ANPD 2/2022](https://www.normasbrasil.com.br/norma/resolucao-2-2022_426801.html) inclui pessoas naturais e dispensa o encarregado, mas exige um canal de contato (art. 11). Ele **não vale para tratamento de alto risco** (arts. 3º e 4º), e dado de saúde em larga escala pode se encaixar. Os critérios incluem dado sensível somado a possível dano moral ou discriminação, então não conte com a dispensa: nomeie um encarregado.
- **Consumidor.** O Código de Defesa do Consumidor vale para quem presta serviço com habitualidade, com ou sem CNPJ. Pessoa física responde com o próprio patrimônio.
- **Quando abrir CNPJ.** Converse com contador antes de cobrar a primeira assinatura: a cobrança habitual envolve nota fiscal e impostos. Fontes de contabilidade dizem que desenvolvimento de software não entra no MEI; **confirme no Portal do Empreendedor**. Um CNPJ também evita expor o CPF e pode separar o seu patrimônio, conforme o tipo de empresa.
- **CNPJ simplificado.** O [Inova Simples](https://www.gov.br/empresas-e-negocios/pt-br/inova-simples) abre CNPJ de graça, pela internet, para quem se declara empresa de inovação. Não confirmei se este app se encaixa: veja as regras antes.
- **O que muda com CNPJ.** O [Marco Civil](https://www2.camara.leg.br/legin/fed/lei/2014/lei-12965-23-abril-2014-778630-publicacaooriginal-143980-pl.html) (art. 15) obriga a pessoa jurídica que oferece app com fim econômico a guardar registros de acesso por 6 meses, em sigilo. Pela letra da lei, não alcança pessoa física, salvo ordem judicial. Hoje o app não guarda esses registros: resolver com a hospedagem **antes** de operar com CNPJ.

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

## Perguntas em aberto e o que a pesquisa respondeu

| Pergunta | Resposta adotada | Onde |
|---|---|---|
| As bases legais estão certas? | Contrato para a conta, consentimento específico para saúde, obrigação legal para a prova e legítimo interesse para segurança. Combinam com o texto da lei | [LGPD](https://www2.camara.leg.br/legin/fed/lei/2018/lei-13709-14-agosto-2018-787077-normaatualizada-pl.html), arts. 7º e 11 |
| O que garante o acesso da Neon e da hospedagem de fora do Brasil? | Um consentimento só para isso, destacado e separado. A ANPD aceita essa hipótese sem cláusulas-padrão. O login segue no art. 33, IX | LGPD, art. 33, VIII; [Resolução 19/2024](https://www.gov.br/anpd/pt-br/acesso-a-informacao/institucional/atos-normativos/regulamentacoes_anpd/resolucao-cd-anpd-no-19-de-23-de-agosto-de-2024), arts. 3º, 9º e 17 |
| Quanto tempo guardar depois da retirada da autorização? | Até a pessoa excluir, sem uso. A lei mantém válido o que foi feito antes enquanto não há pedido de eliminação. **Ponto mais discutível:** os arts. 15 e 16 mandam eliminar ao fim do uso | LGPD, arts. 8º, § 5º, 15 e 16 |
| Declarar 18 anos basta? | Para o grupo fechado, sim: a ANPD aceita em serviço de baixo risco e proíbe em conteúdo vedado a menores. Reavaliar antes de abrir a todos, porque a bula tem uso a partir de 10 anos | [Guia da ANPD](https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia-mecanismos-de-afericao-de-idade.pdf/@@display-file/file), dez/2026; [ECA Digital](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/L15211.htm), art. 9º |
| O relatório de impacto está completo? | Segue o roteiro da ANPD. Falta a aprovação de quem oferece | `docs/ripd.md` |
| O aceite dos termos precisa ser registrado? | Sim, por segurança: quem oferece precisa conseguir provar. Virou uma caixa própria, com versão e data | Tela de autorização |

**O que a pesquisa não resolve:** como um juiz ou a ANPD leria este caso. Os pontos com mais incerteza são a guarda depois da retirada, a transferência por consentimento (a pessoa pode retirar) e o uso por adolescentes. Se um dia houver verba para uma consulta única, leve esses três. Caminhos de custo baixo: núcleo de prática jurídica de uma faculdade de Direito e Sebrae.

## Encarregado de dados

É quem recebe pedidos das pessoas e da ANPD (LGPD, art. 41). O nome completo e o contato aparecem na política. O [guia da ANPD](https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes) diz que quem decide sobre os dados tende a ter conflito de interesse na função.

- **Melhor:** uma pessoa de confiança, que não decide sobre o app e aceita receber as mensagens.
- **Se não houver:** quem oferece o app acumula, com o motivo por escrito, e troca quando puder.

A nomeação é um documento escrito, datado e assinado, guardado fora do repositório. Modelo, adaptado do anexo I do guia:

> [nome de quem oferece] designou, em [data], [nome completo] como encarregado(a) pelo tratamento de dados pessoais, em atendimento ao art. 41 da Lei 13.709/2018. Cabe a essa pessoa: receber reclamações e pedidos dos titulares, prestar esclarecimentos e tomar providências; receber comunicações da ANPD e tomar providências; orientar quem trabalha no app sobre proteção de dados; e as demais atividades do art. 16 do regulamento aprovado pela Resolução CD/ANPD 18/2024. Nas ausências, a função será exercida por [nome do substituto]. [Assinaturas]

## Como aprovar os textos

1. Quem oferece o app lê privacidade, termos, cookies e a tela de autorização, de preferência com os dados já preenchidos.
2. Diz por escrito quais aprova. O Claude nunca aprova por conta própria.
3. Só então a versão perde o final `-rascunho`, com nova data. O app pede a autorização de novo a todos.

# Pesquisa de interface

Feita em dezembro de 2026, a partir das capturas de tela na App Store do Brasil e de textos das próprias empresas. Serve de base para `docs/design-system.md`. São observações nossas, não medições.

## O que cada app faz

| App | O que chama atenção | Cor | Ícones e nomes |
|---|---|---|---|
| Duolingo | Uma cor forte por tela, pouco texto, um botão grande | Verde vivo e cores saturadas | Formas de círculo e retângulo arredondado |
| Headspace | Desenhos simples e coloridos | Laranja, para fugir do azul e cinza comuns na área | Abas Hoje e Explorar |
| Flo | Um círculo enorme diz em que dia do ciclo você está | Rosa, com cartões pastel | Ícones redondos coloridos com nome |
| Clue | Anel do ciclo como tela inicial | Uma cor por categoria | Abas Ciclo, Calendário, Análise |
| How We Feel | A cor organiza as emoções | Uma cor por grupo | Formas geométricas |
| Daylio | Registro rápido, por carinhas | Uma cor por humor | "+" grande no centro do menu |
| Nubank | Topo inteiro na cor da marca | Roxo | Ícone redondo e verbo curto |
| Shotsy | Arco com "é dia de aplicação" | Uma cor por dose | Resumo, Resultados, Calendário |
| Canetinha, Monju | Boneco para escolher o local; anel até a próxima aplicação | Pastel; verde-escuro e dourado | Aplicação, Nutrição, Tratamento |

## Segunda rodada: apps de saúde para adultos

A primeira versão feita com esta pesquisa dava uma cor viva a cada dia e formas arredondadas, como Duolingo e Headspace. O retorno foi que parecia um app de criança. Olhamos então as capturas de Oura, WHOOP, Clue e Function Health. As de outros 8 apps não abriram.

O que os quatro têm em comum: um tom profundo domina; há um só destaque; o dado principal é um número grande em peso médio, com um mostrador de linha fina; ícones são de contorno; cartões são discretos. Nenhum usa uma cor por dia.

## O que adotamos

1. **Uma resposta grande no topo:** "Dia 3 da sua semana", em uma régua com sete dias.
2. **Azul-petróleo profundo e um único destaque âmbar**, que marca o dia da caneta e a ação principal. A Shotsy colore a dose; evitamos isso, porque sugeriria que uma dose é melhor que outra.
3. **Vermelho só para emergência, erro e exclusão.**
4. **Desenhos no estilo de bula**, em linha fina, no lugar de bonecos.
5. **Registrar no centro do menu**, como no Daylio.
6. **Nomes do dia a dia, sempre visíveis:** Hoje, Histórico, Registrar, Bula, Conta.

## O que recusamos

Os concorrentes destacam peso perdido, "antes e depois", calorias e metas. O Duolingo usa sequências de dias e cobrança. Nada disso entra aqui: pode fazer mal a quem tem ou teve transtorno alimentar.

## Referências do visual atual (dezembro de 2026)

**Situação: aplicado em todas as telas.** O usuário viu dois rascunhos com o mesmo desenho e escolheu a opção B, petróleo e âmbar. A opção A, oliva e limão, foi recusada.

O que parecia genérico antes: blocos brancos iguais com ícone em quadradinho, página inicial em grade de quatro cartões, rodapé sem desenho próprio e registro com cara de formulário.

| Peça | Referência | O que veio dela |
|---|---|---|
| Sistema visual | [Wise, no Refero](https://styles.refero.design/style/367c0c6e-73a7-441c-a8ff-91d139ac60dc) | Um tom muito escuro, um só destaque e o resto claro e quieto |
| Componente | [A Week on Sunday, no Scrolltide](https://www.scrolltide.co/components/a-week-on-sunday) | A semana em uma bandeja, com luz no dia atual e o dia em letras grandes |
| Chamada para ação | [Aya](https://www.cta.gallery/cta/aya) e [Heron](https://www.cta.gallery/cta/heronaiapp), no CTA Gallery | Bloco de cor cheia, frase curta e um desenho técnico |
| Rodapé | [Atmos](https://www.footer.design/sites/atmos), no Footer Design | O nome em letras enormes, cortado na base |
| Movimento | [Contour, no Scrollshaders](https://scrollshaders.com/shaders/waves-lines/contour) | Linhas de relevo, redesenhadas em SVG e paradas |

Nenhum código foi copiado. Scrolltide e Scrollshaders são pagos e serviram só para olhar.

## Fontes

- Duolingo: https://blog.duolingo.com/shape-language-duolingos-art-style/
- Headspace: https://www.printmag.com/branding-identity-design/headspaces-refreshed-identity-offerings-signal-new-era-of-empowered-well-being/
- Clue: https://helloclue.com/articles/how-to-use-clue/clue-period-tracking-relaunched-and-newly-designed
- Nubank: https://blog.nubank.com.br/brand-refresh-como-renovamos-a-identidade-visual-do-nubank/
- How We Feel: https://apps.apple.com/story/id1638393948
- Shotsy: https://shotsyapp.com/
- Google, 46 estudos com mais de 18 mil pessoas (dados da própria empresa): https://design.google/library/expressive-material-design-google-research
- Ícones com texto: https://www.nngroup.com/articles/icon-usability/
- Barra de abas: https://developer.apple.com/design/human-interface-guidelines/tab-bars
- Cor e emoção: https://www.journals.vu.lt/psichologija/en/article/view/34682/33640

# Design system

Fonte de verdade visual. O processo de design está na skill `.claude/skills/ui-ux/SKILL.md`.

A pesquisa por trás destas escolhas está em `docs/pesquisa-ui.md`.

## Conceito

Um app de saúde para adultos: **sóbrio, preciso e calmo, sem ser frio**. A vida de quem usa gira em torno da semana entre uma aplicação e outra, e a tela responde primeiro a isso.

O elemento marcante é a **régua da semana** (`WeekTray`): sete dias em uma bandeja escura, começando no dia da caneta, não na segunda-feira. Uma luz âmbar marca hoje, e "Dia 3" aparece bem grande embaixo. O resto é quieto.

O usuário escolheu este visual em dezembro de 2026, a partir de referências reais (`docs/pesquisa-ui.md`). Uma versão antiga dava uma cor viva a cada dia da semana e parecia um app infantil. Não volte a ela.

## Cores

Um tom quase preto domina o topo e o rodapé, um único destaque aparece pouco, e o resto é claro e neutro.

| Token | Valor | Uso |
|---|---|---|
| `deep`, `deep-panel` | `#06222A`, `#0B3440` | Topo e rodapé; painel sobre eles |
| `deep-text`, `deep-track`, `deep-figure` | `#A9C4CB`, `#5F8D99`, `#2A5562` | Sobre o escuro: texto de apoio, contornos e corpo do desenho |
| `accent`, `accent-hover` | `#E9B15F`, `#F3C684` | Âmbar: hoje, o dia da caneta, o local escolhido e a ação principal sobre o escuro |
| `primary`, `-hover`, `-soft` | `#0B5566`, `#083F4C`, `#DBE9ED` | Botões, links e foco sobre fundo claro |
| `background`, `surface` | `#EBF1F2`, `#FFFFFF` | Fundo da página; folhas e campos |
| `foreground`, `muted` | `#10252C`, `#4D626A` | Texto principal e secundário |
| `border`, `control` | `#D0DCDF`, `#6B7F87` | Linha divisória; contorno de campo |
| `figure` | `#B4C8CE` | Corpo no desenho sobre fundo claro |
| `emergency`, `-hover`, `-soft` | `#B3261E`, `#8F1E18`, `#FBEAE8` | Só emergência, erro e exclusão |
| `success`, `success-soft` | `#0F5F3C`, `#E0F1E8` | Registro salvo |
| `notice`, `notice-text` | `#FBF1D9`, `#5C4100` | Conteúdo em revisão |

Regras:

- A régua só diz em que dia da semana a pessoa está. Cor **nunca** indica dose, sintoma, prazo ou se algo está bom ou ruim.
- Vermelho na tela sempre quer dizer emergência, erro ou exclusão.
- Cor nunca é o único sinal: o dia da caneta tem uma seringa; hoje diz "hoje".
- Não acrescente uma segunda cor de destaque. Se algo precisa de atenção, use tamanho e posição.
- O âmbar só cobre uma faixa inteira na chamada final da página inicial.
- `tests/contrast.test.ts` barra combinações abaixo de 4,5:1 em texto e 3:1 em formas. As cores do login ficam repetidas em `src/app/(account)/layout.tsx`.
- Tema claro apenas no MVP.

## Tipografia

- **Schibsted Grotesk** (`font-display`): títulos, botões, menu e números grandes. Feita para jornal: firme, com algarismos claros em tamanho grande.
- **Atkinson Hyperlegible Next** (`font-sans`): textos e formulários. Desenhada para baixa visão, com letras difíceis de confundir.

| Papel | Tamanho | Peso |
|---|---|---|
| Dia da semana, dose e título da página inicial | bem maior que o resto, letras mais juntas | 400 a 500 |
| Título da página | 32 px | 500 |
| Título de seção | 22 px | 500 a 600 |
| Rótulo e botão | 16 a 18 px | 600 |
| Texto | 16 px, linha 1,5 | 400 |
| Apoio | 14 px | 400 |

As duas fontes são servidas pelo app. Tamanhos em `rem`; títulos e números grandes têm limite pela largura, para o texto ampliado a 200% não cortar palavras.

## Espaço e forma

- Escala: 4, 8, 12, 16, 24, 32, 48 px. Margem lateral: 16 px no celular, 24 px a partir de 768 px.
- Uma coluna de até 640 px. Só a página inicial usa `data-wide`, mais larga.
- **Faixa (`band`):** cor de lado a lado da janela. Toda tela começa e termina em uma faixa escura. `on-deep` ajusta texto e foco sobre ela.
- **Folha (`card`):** bloco branco, canto de 20 px, sem contorno, sombra ou gradiente. Use só para agrupar; dado principal fica solto na página, separado por linha.
- Botão e campo com canto de 12 px. Alvo de toque: mínimo de 44 × 44 px.
- As linhas de relevo (`public/relief.svg`) aparecem só na página inicial, paradas.

## Componentes

- **`WeekTray` e `WeekPosition`:** a régua da semana e o dia em letras grandes. Só em Hoje, na página inicial e na apresentação.
- **`SiteChooser`:** o local da aplicação em um desenho do corpo, com linhas até o nome, como em uma bula. Os botões de seleção são o controle de verdade; tocar no corpo aciona o mesmo botão.
- **`PageHeader`:** faixa escura com o título. Toda tela da conta começa com ela, menos Hoje e Registrar, que têm conteúdo próprio na faixa.
- **`Tour`:** apresentação do primeiro acesso, em três partes que usam os componentes reais do app. Dá para pular, voltar e deslizar com o dedo. Fica também em Conta. O app não guarda quem já viu.
- **`LinkList`:** lista de caminhos em uma folha branca, um por linha, com ícone, nome e explicação curta.
- **`SiteFooter`:** aviso, links legais e quem oferece o app. O nome em letras enormes aparece só na página inicial.
- **`Disclosure`:** guarda formulário ou texto longo até a pessoa pedir. Uma tela mostra primeiro o que já se sabe e só depois os campos.
- **`DateTimeline`:** datas em ordem, com "Agora" entre elas. Só ordena; não diz o que fazer.
- **Escolha com desenho (`ChoiceField`):** caneta ou frasco, com o botão de seleção sempre visível.
- **Botão principal:** um por tela. Texto diz a ação: "Registrar aplicação", não "Enviar".
- **Foco:** contorno de 3 px em tudo que recebe teclado: `primary` no claro, branco no escuro.
- **Campos:** rótulo sempre visível; erro logo abaixo, dizendo como corrigir; o foco vai para o primeiro. O que foi digitado não se perde.
- **Emergência:** link fixo no topo de todas as telas, com texto, não só ícone.
- **Apagar ou retirar:** sempre em dois passos, com `ConfirmAction`.
- **Regra da bula:** citação entre aspas, com fonte e selo "conteúdo em revisão". As datas da pessoa ficam acima, separadas.
- **Menu:** Hoje, Histórico, Registrar, Bula e Conta. Embaixo no celular, abaixo do topo a partir de 768 px. "Registrar" fica no centro e em destaque.

## Ícones e desenhos

- Ícones só Lucide, de contorno, sem preenchimento, sempre com texto. Sem emoji.
- Desenhos próprios em `src/components/illustrations.tsx`, no estilo de bula: linha fina e poucas cores. Caneta e frasco são genéricos, sem forma, cor ou rótulo de marca.
- O local da aplicação usa um diagrama neutro do corpo, com a região destacada. Ele não representa tipo de corpo, peso ou medida, e é sempre o mesmo.

## Movimento

Enjoo é comum neste tratamento, então o movimento é **curto, pequeno e nunca se repete**. Ele serve para mostrar o que mudou.

| Onde | O que acontece |
|---|---|
| Abrir uma tela | Os blocos sobem 10 px, um após o outro. A faixa escura já está lá |
| Régua da semana | A luz vai do dia da caneta até hoje, uma vez. É o momento forte do app |
| Menu | A marca desliza até o item no toque, antes de a tela chegar |
| Escolher o local | A região do corpo aparece no desenho |
| Registro salvo | O sinal de confirmação se desenha |
| Linha do tempo | Os pontos surgem em ordem |
| Botões e painéis | O botão cede ao toque; o painel abre aos poucos |
| Apresentação | A parte nova vem do lado para onde a pessoa avançou |

- Tudo é CSS, em `globals.css`, sem biblioteca. `data-stagger` anima os itens de uma lista; `data-still` desliga a entrada.
- **A emergência não tem animação:** tudo aparece de uma vez.
- Com `prefers-reduced-motion`, sem movimento. `tests/motion.test.ts` cobra essas regras.
- Só o ícone de "Salvando…" gira, enquanto o app espera.

## Voz

Português simples, frases curtas, "você". Descreve, não julga.

| Em vez de | Escreva |
|---|---|
| "Você esqueceu de registrar!" | "Sem registro neste dia" |
| "Parabéns, você comeu menos!" | "Registro salvo" |
| "Seu sintoma é normal" | "Fale com quem prescreveu seu tratamento" |

## Não usar

Balança, fita métrica, prato vazio, foto ou silhueta que sugira peso, "antes e depois"; sequências, medalhas, confete e metas; gradientes, vidro e cards dentro de cards; grade de blocos iguais com ícone em quadradinho; fundo que se mexe; várias cores vivas na mesma tela, formas de brinquedo, letras muito redondas e mascotes; termos como "emagreça" e "queime"; nomes ou cores de marcas de medicamentos.

## Modo ED

Esconde peso, números de proteína e sequências de dias. O registro de proteína continua, em palavras. A tela não mostra lacunas do tipo "valor oculto", que chamariam atenção para o número. Vale também para o relatório.

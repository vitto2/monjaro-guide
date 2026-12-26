# Design system

Fonte de verdade visual. O processo de design está na skill `.claude/skills/ui-ux/SKILL.md`.

A pesquisa por trás destas escolhas está em `docs/pesquisa-ui.md`.

## Conceito

Um app de saúde para adultos: **sóbrio, preciso e calmo, sem ser frio**. A vida de quem usa gira em torno da semana entre uma aplicação e outra, e a tela responde primeiro a isso.

O elemento marcante é o **mostrador da semana** (`WeekArc`): um arco fino de sete trechos que começa no dia da caneta, não na segunda-feira, com o dia atual em letras grandes no centro. O resto é quieto.

A versão anterior dava uma cor viva a cada dia da semana. Foi trocada em dezembro de 2026, porque parecia um app infantil. Não volte a ela.

## Cores

Um tom profundo domina, um único destaque aparece pouco, e o resto é neutro.

| Token | Valor | Uso |
|---|---|---|
| `deep`, `deep-text` | `#0B3B47`, `#C3D9DE` | Topo das telas e o texto de apoio sobre ele |
| `deep-passed`, `deep-track` | `#9BCAD3`, `#5F8D99` | Dias que passaram e dias que faltam no mostrador |
| `accent`, `accent-hover` | `#E9B15F`, `#F3C684` | Âmbar: só o dia da caneta e a ação principal sobre o topo escuro |
| `primary`, `-hover`, `-soft` | `#0B5566`, `#083F4C`, `#E2EDF0` | Botões, links, foco e item escolhido |
| `background`, `surface` | `#F4F7F8`, `#FFFFFF` | Fundo da página; cartões e campos |
| `foreground`, `muted` | `#14282F`, `#50636B` | Texto principal e secundário |
| `border`, `control` | `#D9E2E5`, `#6B7F87` | Contorno de cartão; contorno de campo |
| `figure` | `#B4C8CE` | Corpo no desenho dos locais de aplicação |
| `emergency`, `-hover`, `-soft` | `#B3261E`, `#8F1E18`, `#FBEAE8` | Só emergência, erro e exclusão |
| `success`, `success-soft` | `#0F5F3C`, `#E0F1E8` | Registro salvo |
| `notice`, `notice-text` | `#FBF1D9`, `#5C4100` | Conteúdo em revisão |

Regras:

- O mostrador só diz em que dia da semana a pessoa está. Cor **nunca** indica dose, sintoma, prazo ou se algo está bom ou ruim.
- Vermelho na tela sempre quer dizer emergência, erro ou exclusão.
- Cor nunca é o único sinal: o dia da caneta tem uma seringa; hoje é mais grosso e diz "hoje".
- Não acrescente uma segunda cor de destaque. Se algo precisa de atenção, use tamanho e posição.
- `tests/contrast.test.ts` barra combinações abaixo de 4,5:1 em texto e 3:1 em formas. As cores do login ficam repetidas em `src/app/(account)/layout.tsx`.
- Tema claro apenas no MVP.

## Tipografia

- **Instrument Sans** (`font-display`): títulos, botões, menu e números grandes. Discreta e precisa, em peso médio.
- **Atkinson Hyperlegible Next** (`font-sans`): textos e formulários. Desenhada para baixa visão, com letras difíceis de confundir.

| Papel | Tamanho | Peso |
|---|---|---|
| Número do dia | até 60 px | 500 |
| Título da página | 28 px | 600 |
| Título de seção | 20 px | 600 |
| Rótulo e botão | 16 a 18 px | 600 |
| Texto | 16 px, linha 1,5 | 400 |
| Apoio | 14 px | 400 |

As duas fontes são servidas pelo app. Tamanhos em `rem`; títulos e números grandes têm limite pela largura, para o texto ampliado a 200% não cortar palavras.

## Espaço e forma

- Escala: 4, 8, 12, 16, 24, 32, 48 px. Margem lateral: 16 px no celular, 24 px a partir de 768 px.
- Uma coluna de até 640 px. Só a página inicial usa `data-wide`, de até 1024 px.
- Raio: botão e campo 8 a 10 px, cartão 14 px. O topo escuro é reto. Cartão branco com contorno de 1 px, sem sombra e sem gradiente.
- Alvo de toque: mínimo de 44 × 44 px.

## Componentes

- **`PageHeader`:** faixa escura com título e um ícone pequeno de contorno. Toda tela da conta começa com ela, menos Hoje, que tem o mostrador.
- **`Tour`:** apresentação do primeiro acesso, em três partes que usam os componentes reais do app. Dá para pular, voltar e deslizar com o dedo. Fica também em Conta. O app não guarda quem já viu.
- **`IconBadge`:** ícone de contorno sobre fundo `primary-soft`, sempre ao lado do texto.
- **`Disclosure`:** guarda formulário ou texto longo até a pessoa pedir. Uma tela mostra primeiro o que já se sabe e só depois os campos.
- **`DateTimeline`:** datas em ordem, com "Agora" entre elas. Só ordena; não diz o que fazer.
- **Escolha com desenho (`ChoiceField`):** cartões grandes, com o botão de seleção sempre visível.
- **Botão principal:** um por tela. Texto diz a ação: "Registrar aplicação", não "Enviar".
- **Foco:** contorno de 3 px em `primary`, em tudo que recebe teclado.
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
| Mostrador da semana | Enche do dia da caneta até hoje |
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

Balança, fita métrica, prato vazio, foto ou silhueta que sugira peso, "antes e depois"; sequências, medalhas, confete e metas; gradientes, vidro e cards dentro de cards; várias cores vivas na mesma tela, formas de brinquedo, letras muito redondas e mascotes; termos como "emagreça" e "queime"; nomes ou cores de marcas de medicamentos.

## Modo ED

Esconde peso, números de proteína e sequências de dias. O registro de proteína continua, em palavras. A tela não mostra lacunas do tipo "valor oculto", que chamariam atenção para o número. Vale também para o relatório.

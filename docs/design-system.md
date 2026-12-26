# Design system

Fonte de verdade visual. O processo de design está na skill `.claude/skills/ui-ux/SKILL.md`.

A pesquisa por trás destas escolhas está em `docs/pesquisa-ui.md`.

## Conceito

A vida de quem usa o app gira em torno da semana entre uma aplicação e outra. **Cada dia da semana tem uma cor**, e o app inteiro muda de cor conforme o dia de hoje: amarelo no domingo, azul na segunda, verde-limão no sábado.

O elemento marcante é o **arco da semana** (`WeekArc`): sete círculos que começam no dia da caneta, não na segunda-feira, com o dia atual em letras grandes no centro. O resto usa formas simples e fundo claro, para a cor não cansar quem está enjoado.

## Cores

| Token | Valor | Uso |
|---|---|---|
| `day-0` a `day-6` | `#FFCB3D` `#74C7FF` `#5EDCAB` `#C3ABFF` `#FFA552` `#FF9FC6` `#C3E34F` | Domingo a sábado, sempre com texto `foreground` |
| `today` | cor do dia | `bg-today`: topo das telas, ícones, item atual do menu. Nas páginas públicas, vira `primary-soft` |
| `background`, `surface` | `#FFFFFF` | Fundo da página, campos |
| `panel` | `#EEF6F7` | Blocos de conteúdo |
| `foreground` | `#10313B` | Texto principal e o dia de hoje no arco |
| `muted` | `#45606A` | Texto secundário |
| `border`, `control` | `#D5E3E6`, `#6A838C` | Divisória decorativa; contorno de campo |
| `primary`, `primary-hover`, `primary-soft` | `#00596B`, `#003F4D`, `#D6EEF1` | Ação principal, links e foco |
| `emergency`, `-hover`, `-soft` | `#B3261E`, `#8F1E18`, `#FDE8E5` | Só emergência, erro e exclusão |
| `success`, `success-soft` | `#0F5F3C`, `#D3F5E4` | Registro salvo |
| `notice`, `notice-text` | `#FFF0C2`, `#5C4100` | Conteúdo em revisão |

Regras:

- A cor do dia só diz qual é o dia da semana. **Nunca** indica dose, sintoma, prazo ou se algo está bom ou ruim.
- Vermelho não é cor de nenhum dia. Assim, vermelho na tela sempre quer dizer emergência ou erro.
- Cor nunca é o único sinal: o dia da caneta tem forma própria e seringa; hoje é escuro, maior e diz "hoje".
- `tests/contrast.test.ts` barra combinações abaixo de 4,5:1 em texto e 3:1 em formas. As cores do login ficam repetidas em `src/app/(account)/layout.tsx`.
- Tema claro apenas no MVP.

## Tipografia

- **Gabarito** (`font-display`): títulos, botões, menu e números grandes. Arredondada e forte, dá a voz do app.
- **Atkinson Hyperlegible Next** (`font-sans`): textos e formulários. Desenhada para baixa visão, com letras difíceis de confundir.

| Papel | Tamanho | Peso |
|---|---|---|
| Número do dia | até 60 px | 800 |
| Título da página | 32 px | 800 |
| Título de seção | 22 px | 700 |
| Rótulo e botão | 18 px | 600 |
| Texto | 16 px, linha 1,5 | 400 |
| Apoio | 14 px | 400 |

As duas fontes são servidas pelo app. Tamanhos em `rem`; títulos e números grandes têm limite pela largura, para o texto ampliado a 200% não cortar palavras.

## Espaço e forma

- Escala: 4, 8, 12, 16, 24, 32, 48 px. Margem lateral: 16 px no celular, 24 px a partir de 768 px.
- Uma coluna de até 640 px. Só a página inicial usa `data-wide`, de até 1024 px.
- Raio: botão em pílula, campo 16 px, bloco 24 px, topo colorido 32 a 40 px. Sem sombra e sem gradiente.
- Alvo de toque: mínimo de 44 × 44 px.

## Componentes

- **`PageHeader`:** topo colorido com título e um ícone decorativo grande. Toda tela da conta começa com ele, menos Hoje, que tem o arco.
- **`IconBadge`:** ícone dentro de um quadrado arredondado colorido, sempre ao lado do texto.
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

- Ícones só Lucide, traço arredondado com preenchimento leve, sempre com texto. Sem emoji.
- Desenhos próprios em `src/components/illustrations.tsx`, feitos de círculos e retângulos arredondados. Caneta e frasco são genéricos, sem forma, cor ou rótulo de marca.
- O local da aplicação usa um boneco de sinalização, como o das portas. Ele não representa tipo de corpo, peso ou medida.

## Movimento

O arco surge dia a dia ao abrir a tela, em menos de 1 segundo. Fora isso, só transições de cor de 150 ms e a confirmação de registro salvo. Com `prefers-reduced-motion`, sem movimento.

## Voz

Português simples, frases curtas, "você". Descreve, não julga.

| Em vez de | Escreva |
|---|---|
| "Você esqueceu de registrar!" | "Sem registro neste dia" |
| "Parabéns, você comeu menos!" | "Registro salvo" |
| "Seu sintoma é normal" | "Fale com quem prescreveu seu tratamento" |

## Não usar

Balança, fita métrica, prato vazio, foto ou silhueta que sugira peso, "antes e depois"; sequências, medalhas, confete e metas; gradientes, vidro e cards dentro de cards; termos como "emagreça" e "queime"; nomes ou cores de marcas de medicamentos.

## Modo ED

Esconde peso, números de proteína e sequências de dias. O registro de proteína continua, em palavras. A tela não mostra lacunas do tipo "valor oculto", que chamariam atenção para o número. Vale também para o relatório.

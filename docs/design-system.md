# Design system

Fonte de verdade visual. O processo de design está na skill `.claude/skills/ui-ux/SKILL.md`.

## Conceito

A vida de quem usa o app gira em torno da semana entre uma aplicação e outra. O elemento marcante é a **faixa da semana**: sete dias que começam no dia da caneta, não na segunda-feira. Todo o resto é quieto, porque a pessoa pode estar enjoada, cansada ou preocupada.

## Cores

| Token | Valor | Uso |
|---|---|---|
| `background` | `#F2F6F8` | Fundo da página |
| `surface` | `#FFFFFF` | Blocos e campos |
| `foreground` | `#1B2A38` | Texto principal |
| `muted` | `#4C5C6A` | Texto secundário |
| `border` | `#D3DDE3` | Divisórias decorativas |
| `control` | `#738391` | Contorno de campos e botões |
| `primary` | `#0E5A6D` | Ação principal, links e foco |
| `primary-hover` | `#0A4656` | Ação principal sob o cursor ou pressionada |
| `primary-soft` | `#DCEBEF` | Seleção e destaque suave |
| `marker` | `#F2B84B` | Só o dia da aplicação, com texto `foreground` |
| `emergency` | `#B3261E` | Só emergência e erro |
| `emergency-hover` | `#8F1E18` | Botão de emergência sob o cursor ou pressionado |
| `success` | `#1F6B45` | Confirmação de registro salvo |
| `notice` | `#FFF3D6` | Fundo de "conteúdo em revisão", com texto `notice-text` |
| `notice-text` | `#5C4100` | Texto sobre `notice` |

Regras: cor nunca é o único sinal. Vermelho não marca sintoma, fome nem dia sem registro. Tema claro apenas no MVP; os tokens permitem criar o escuro depois.

## Tipografia

**Atkinson Hyperlegible Next**, desenhada para baixa visão, com letras difíceis de confundir. Uma família só, servida pelo app.

| Papel | Tamanho / linha | Peso |
|---|---|---|
| Título da página | 28 / 34 px | 700 |
| Título de seção | 20 / 28 px | 700 |
| Texto | 16 / 24 px | 400 |
| Rótulo e botão | 16 / 24 px | 600 |
| Apoio | 14 / 20 px | 400 |

Tamanhos em `rem`, para respeitar o ajuste do aparelho. Nada abaixo de 14 px. Linhas com até 65 caracteres.

## Espaço e forma

- Escala: 4, 8, 12, 16, 24, 32, 48 px. Margem lateral: 16 px no celular, 24 px a partir de 768 px.
- Uma coluna de até 640 px. Telas largas ganham respiro, não mais colunas.
- Raio: 8 px em controles, 12 px em blocos. Sem sombras decorativas; blocos se separam por espaço e cor de fundo.
- Alvo de toque: mínimo de 44 × 44 px, com 8 px entre alvos.

## Componentes

- **Botão principal:** um por tela. Texto diz a ação: "Registrar aplicação", não "Enviar".
- **Foco:** contorno de 3 px em `primary`, afastado 2 px, em tudo que recebe teclado.
- **Campos:** rótulo sempre visível; erro logo abaixo, dizendo como corrigir. O que foi digitado não se perde.
- **Emergência:** link fixo no topo de todas as telas, com texto, não só ícone.
- **Selo "conteúdo em revisão":** junto do texto clínico em rascunho, com a fonte.
- **Ícones:** só Lucide, sempre com texto ao lado ou nome acessível. Sem emoji.
- **Navegação:** barra inferior no celular com até 4 destinos, respeitando a área segura. A partir de 768 px, fica abaixo do topo. Destinos: Semana, Aplicações, Bula e Conta.
- **Formulários:** `src/components/form/`. O que a pessoa digitou volta quando há erro, e o foco vai para o primeiro campo a corrigir.
- **Apagar ou retirar:** sempre em dois passos, com `ConfirmAction` e botão de contorno vermelho.
- **Regra da bula:** citação entre aspas, com fonte e selo. As datas da pessoa ficam acima, em bloco separado.

## Movimento

Só para confirmar uma ação ou mostrar de onde algo veio, entre 150 e 200 ms, com opacidade ou deslocamento curto. Com `prefers-reduced-motion`, sem movimento.

## Voz

Português simples, frases curtas, "você". Descreve, não julga.

| Em vez de | Escreva |
|---|---|
| "Você esqueceu de registrar!" | "Sem registro neste dia" |
| "Parabéns, você comeu menos!" | "Registro salvo" |
| "Seu sintoma é normal" | "Fale com quem prescreveu seu tratamento" |

## Não usar

Balança, fita métrica, prato vazio, corpo ou "antes e depois"; sequências, medalhas, confete e metas; gradientes, vidro e cards dentro de cards; termos como "emagreça" e "queime"; nomes ou cores de marcas de medicamentos.

## Modo ED

Esconde peso, números de proteína e sequências de dias. O registro de proteína continua, em palavras. A tela não mostra lacunas do tipo "valor oculto", que chamariam atenção para o número. Vale também para o relatório.

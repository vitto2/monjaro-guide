# Métodos de design

Apoio da skill `ui-ux`. Leia só a seção que a tarefa pede. **`docs/design-system.md` e o `CLAUDE.md` vencem tudo aqui.**

Como se aplica ao Dia da Caneta:

- **Dials:** variação 3, movimento 2, densidade 4. É app de saúde, para quem pode estar com enjoo. O visual sóbrio foi escolha do usuário: refine, não substitua.
- **Elemento-assinatura:** a régua da semana (`WeekTray`). O resto fica quieto.
- `PRODUCT.md` é `docs/PRD.md`, e `DESIGN.md` ou `MASTER.md` é `docs/design-system.md`. Não crie outros.
- **Modo da tela:** a página inicial convence; as telas da conta servem para operar; bula e textos legais, para ler. A emergência só orienta, sem enfeite e sem animação.
- Diagramas em `docs/` usam texto ou SVG, sem marca de medicamento e sem dado real.

## Qual seção usar

| Se o pedido é… | Aplique | Desvie para… |
|---|---|---|
| Criar/refatorar página, tela ou componente; escolher cor, fonte, layout; revisar UX/acessibilidade | **1. UI UX Pro Max** (sistema primeiro) + **4. Frontend Design** (direção de arte) | Revisão de algo que já existe → **3. Impeccable** |
| "Tira a cara de IA", landing/portfólio/redesign com identidade | **2. Taste** | Construção nova do zero → **4. Frontend Design** como constituição, Taste como disciplina |
| Criticar, auditar, polir, animar, corrigir interface existente; "o que tá fraco aqui?" | **3. Impeccable** (verbos + critique/audit) | Refazer do zero → **4 + 2** |
| Direção estética, tipografia, identidade visual de uma tela nova | **4. Frontend Design** | Tokens/checklist técnico → **1. UI UX Pro Max** |
| Diagrama bonito/editorial (arquitetura, fluxo, jornada) para post, slide ou documento | **5. Diagram Design** | Diagrama de código/plano editável e validado → **6. Archify** |
| Transformar plano, documento ou codebase em diagrama estruturado; diagnosticar arquitetura | **6. Archify** | Peça visual editorial única → **5. Diagram Design** |

Objetivo do time: páginas e telas com identidade própria, que não pareçam geradas por IA, e diagramas limpos. Ordem de autoridade quando as skills de design conflitam: **o briefing do usuário vence sempre** (identidade, cores e fontes fixadas por ele valem mesmo contra alerta de padrão saturado); depois, **4. Frontend Design** é a constituição (direção de arte), **2. Taste** é a disciplina anti-genérico, **1. UI UX Pro Max** é o sistema e o checklist técnico, **3. Impeccable** é o vocabulário de revisão e acabamento sobre o que já existe. Refinamento preserva a identidade existente; redesign substitui — confirme qual dos dois o usuário quer antes de apagar uma identidade.

## 1. UI UX Pro Max — sistema de design antes da tela ⚙️

**Quando usar:** qualquer pedido visual — criar ou refatorar página/componente, escolher cor/fonte/layout, montar dashboard, revisar UX ou acessibilidade. É a skill do "olhar profissional": em vez de chutar o visual, você declara um sistema e constrói dentro dele.

**Limite honesto:** a skill original consulta uma base de dados pesquisável (estilos, paletas por tipo de produto, pares de fontes, diretrizes UX, tipos de gráfico, orientações por stack). Sem essa base, você executa o protocolo abaixo com seu conhecimento: o sistema declarado + o checklist de prioridades. Não afirme ter "consultado a base"; declare as escolhas e o porquê.

**Entradas necessárias:** o que é o produto, para quem é, palavras de estilo desejadas (ex.: "calmo", "premium", "brutalista") e a stack, se houver código (HTML/Tailwind, React, Next.js, Vue, Svelte, SwiftUI, Flutter, shadcn etc.). Se faltar produto/público, pergunte; stack você infere do projeto.

**Método:**
1. **Analise o pedido:** tipo de produto, público, sinais de estilo, stack. Uma intenção dominante por vez — não misture três direções estéticas na mesma tela.
2. **Gere o design system primeiro, antes de qualquer código ou layout:** padrão de página (ex.: hero + prova + features; dashboard com sidebar; pricing comparativo), estilo visual nomeado, paleta como **tokens semânticos** (background, surface, text, muted, accent, border, sucesso/erro — nunca hex solto espalhado pelo código), par tipográfico com papéis (display, corpo, utilitário/mono), escala de espaçamento, raio de canto, sombra, efeitos permitidos e **anti-padrões a evitar neste projeto** (liste 3–5 explicitamente).
3. **Buscas direcionadas por domínio, só quando necessário:** cor, tipografia, padrão de landing, tipo de gráfico, diretriz UX, ícones, animação. Cada consulta com intenção única; sintetize numa direção coerente — nunca despeje opções cruas sem recomendação.
4. **Orientação de stack só depois de fechar a intenção UX.** Primeiro o que a tela precisa fazer e como deve parecer; depois como a stack expressa isso.
5. **Persista o sistema quando o projeto for contínuo:** proponha gravar em `design-system/<projeto>/MASTER.md`, com overrides por página quando uma página fugir do padrão (regra: página > master). Sessões futuras leem o master antes de desenhar qualquer tela nova.
6. **Checklist pré-entrega** (abaixo) antes de declarar pronto.

**Checklist de prioridades 1→10 (nesta ordem; prioridade alta não se sacrifica por prioridade baixa):**
1. **Acessibilidade:** contraste mínimo 4.5:1 para texto, foco visível em tudo que é interativo, texto alternativo em imagens informativas, `aria-labels` onde o ícone não tem texto, navegação completa por teclado.
2. **Toque e interação:** alvos de toque ≥ 44×44px, espaçamento ≥ 8px entre alvos, feedback de loading em toda ação assíncrona, nada essencial só no hover.
3. **Performance:** imagens em WebP/AVIF, lazy load abaixo da dobra, CLS < 0,1 (reserve espaço para imagens e fontes), sem bloquear a renderização com enfeite.
4. **Seleção de estilo:** estilo combina com o tipo de produto e o público; ícones em SVG (biblioteca consistente) — **nunca emoji como ícone de interface**.
5. **Layout e responsivo:** mobile-first, sem scroll horizontal em nenhuma largura, grade e margens consistentes, uma hierarquia visual clara por tela.
6. **Tipografia e cor:** corpo base ~16px, line-height ~1.5, escala tipográfica com intenção (não tamanhos aleatórios), tokens semânticos, cor de destaque usada com parcimônia e significado.
7. **Animação:** 150–300ms para transições de interface, movimento com significado (orientar, confirmar, revelar), respeitar `prefers-reduced-motion`.
8. **Formulários e feedback:** label visível (não só placeholder), erro junto ao campo explicando como corrigir, sucesso confirmado, validação no momento certo (não gritar antes da pessoa terminar de digitar).
9. **Navegação:** bottom nav com no máximo 5 itens, deep linking para estados importantes, localização atual sempre evidente.
10. **Gráficos:** legenda e tooltip, nunca comunicar só por cor (adicione rótulo, padrão ou posição), tipo de gráfico certo para a pergunta (comparação, tendência, parte-do-todo, distribuição).

**Formato de saída:** o design system declarado (padrão de página, estilo, tokens de cor, fontes e papéis, espaçamento, anti-padrões) + a implementação na stack do projeto; em revisão, lista de problemas UX priorizada pela ordem 1→10, cada um com onde está, por que importa e a correção.

**Erros a evitar:** começar pelo código e "ver no que dá"; hex solto e fonte solta fora dos tokens; emoji como ícone; hover como único caminho; contraste bonito mas ilegível; entregar sem rodar o checklist.

## 2. Taste — disciplina anti-"cara de IA"

**Quando usar:** landing page, portfólio, página de produto, redesign — qualquer tela onde o risco é parecer template genérico gerado por IA. Também quando o usuário disser "tira a cara de IA", "tá muito genérico", "parece feito por IA".

**Entradas necessárias:** briefing (o que é, para quem, o que a página precisa fazer) e referências, se houver. Regra de autoridade: **a referência manda nos específicos** (cores, fontes, clima); **esta skill manda na disciplina** anti-genérico. Se o usuário fixou identidade, ela vence qualquer proibição abaixo.

**Método:**
1. **Design read primeiro.** Antes de qualquer regra, classifique: que tipo de negócio é (software, jogo, tech, produto físico, serviço, lugar), qual o sinal estético do briefing/referência e qual o modo da superfície (persuadir, operar, ler, experimentar). Nenhuma regra dispara automaticamente; tudo é contextual ao read.
2. **Fixe os três dials (1–10) e declare-os:**
   - `DESIGN_VARIANCE` — simetria e previsibilidade (1) → caos artístico controlado (10).
   - `MOTION_INTENSITY` — estático (1) → cinematográfico (10).
   - `VISUAL_DENSITY` — galeria arejada (1) → cockpit lotado de informação (10).
   - Baseline neutra: **8/6/4**. Inferências típicas: minimalista/calmo estilo Linear → 5–6 / 3–4 / 2–3; premium/luxo → 7–8 / 5–7 / 3–4; playful, agência, nível Awwwards → 9–10 / 8–10 / 3–4; confiança e setor regulado (finanças, saúde, jurídico) → 3–4 / 2–3 / 4–5; redesign preservando identidade → dials iguais aos atuais, +1 em motion. Presets: landing SaaS 7/6/4; agência 9/8/3; portfólio 8/7/3.
3. **Derive tokens e layout dos dials, variando de projeto para projeto.** Paleta adequada ao ramo (não a mesma paleta para todo cliente), par de fontes com caráter, e layout de hero escolhido entre várias estruturas possíveis — o erro clássico é repetir sempre o mesmo hero. Se dois projetos seguidos saírem com a mesma cara, você falhou nesta etapa.
4. **Construa a partir de um sistema só:** uma seção por tela (cada seção com um trabalho), margens laterais iguais em tudo, navegação fixa coerente, rodapé que fecha a página de verdade. Consistência de sistema é o que separa "desenhado" de "gerado".
5. **Gate de acabamento antes de entregar:** renderize (ou imagine renderizado em mobile e desktop) e cheque cada regra abaixo como PASS/WARN/FAIL; inclua uma varredura da copy contra palavras/frases de slop e placeholders esquecidos (lorem ipsum, "Sua Empresa", depoimento inventado, número redondo sem fonte). Corrija os FAILs; justifique os WARNs que ficarem.

**Proibições típicas (anti-slop) — defaults proibidos, salvo briefing explícito em contrário:**
- Hero centralizado genérico quando `DESIGN_VARIANCE` > 4 (centralizado é a escolha de quem não escolheu).
- Inter (ou a fonte default da stack) apresentada como fonte "premium" sem decisão deliberada.
- Roxo/lilás como cor de destaque "da página" sem relação com a marca; gradiente índigo→roxo; botões com gradiente brilhante.
- Cards genéricos em excesso: em densidade alta, troque card por `border-top`, `divide-y` e espaço em branco — estrutura por linha e ritmo, não por caixinha.
- Emoji em código ou interface: use ícones SVG de uma família só (Radix, Phosphor ou equivalente).
- Neutros absolutos sem temperatura (preto puro sobre branco puro em tudo): use neutros com leve viés (Zinc/Slate ou equivalente) e **um** destaque singular de alto contraste.
- Glassmorphism só com blur: se usar, exige borda interna e sombra interna para ter materialidade.
- Sombras coloridas difusas, bordas arredondadas iguais em tudo, espaçamento idêntico entre todas as seções — uniformidade sem intenção denuncia geração.

**Formato de saída:** a página construída dentro do sistema declarado (dials + tokens + estrutura), com uma nota curta do design read e dos dials escolhidos e por quê. Em revisão de página existente: lista de "tells" encontrados com a correção de cada um.

**Erros a evitar:** aplicar as proibições como lei contra um briefing explícito; dials altos em setor que pede confiança; variar por variar (variance sem sistema vira bagunça); entregar sem o gate.

## 3. Impeccable — vocabulário de revisão e acabamento ⚙️

**Quando usar:** interface que **já existe** e precisa ser desenhada melhor, redesenhada, criticada, auditada, polida ou animada (web ou app nativo). É a skill do crítico: aponta o que está fraco e corrige em alvo estreito.

**Limite honesto:** a original tem detector automático de regras e iteração visual ao vivo no navegador. Sem isso, você executa a revisão manualmente com as listas abaixo e verifica o resultado renderizado nos tamanhos em que ele vai ao ar sempre que o ambiente permitir. Não afirme ter "rodado o detector".

**Entradas necessárias:** o alvo (página, seção ou componente) e o comando/verbo — ou só o pedido em linguagem comum, que você traduz para o verbo certo.

**Método:**
1. **Contexto antes de editar:** se o projeto não tiver memória de produto/design, proponha criar `PRODUCT.md` (para quem é, o que precisa fazer, restrições — pergunte só o que não dá para inferir do código) e `DESIGN.md` (sistema visual existente: tokens, fontes, padrões). Carregue os dois antes de qualquer edição de UI.
2. **Determine o modo de superfície:** Persuade (vender/convencer), Operate (operar uma ferramenta), Read (ler conteúdo), Experience (vivenciar/brand). O modo muda o que é "bom": densidade que é virtude em Operate é defeito em Persuade.
3. **Execute num alvo estreito:** uma seção ou componente por vez, não a página inteira de uma vez. Honre identidade, comportamento e copy fora do escopo do pedido.
4. **Verifique renderizado** nos tamanhos reais (mobile e desktop no mínimo) antes de declarar pronto. Termine o trabalho sem atalhos: estado vazio, erro, overflow e texto longo fazem parte da entrega.

**Vocabulário de verbos (traduza o pedido para um deles e execute só ele):**
- *Direcionar:* `bolder` (amplificar design tímido), `quieter` (acalmar design barulhento), `distill` (remover o desnecessário até sobrar o essencial), `colorize` (introduzir cor com intenção), `typeset` (fonte, escala e hierarquia tipográfica), `layout` (espaçamento, ritmo, alinhamento), `animate` (movimento com significado), `delight` (um momento de prazer, um só), `overdrive` (efeito avançado: shader, física de mola, scroll coreografado — só com motivo).
- *Revisar:* `critique` (revisão de UX pontuada contra heurísticas de usabilidade, correções ranqueadas por impacto), `audit` (relatório técnico: acessibilidade, performance, temas claro/escuro, responsivo — achados de **P0 bloqueante** a **P3 polimento**).
- *Finalizar:* `polish` (passada final de acabamento), `harden` (erros, i18n, overflow, edge cases), `clarify` (reescrever copy confusa da interface), `adapt` (outras telas/dispositivos), `optimize` (performance), `onboard` (primeiro uso e estados vazios).
- *Planejar:* `shape` (planejar a UX antes do código), `init`/`document` (criar PRODUCT.md/DESIGN.md), `extract` (extrair componentes e tokens repetidos para o design system).

**Tells de IA e defeitos que a revisão deve caçar:**
- Inter em tudo sem decisão; gradiente roxo→azul; texto com gradiente; cards dentro de cards; texto cinza sobre fundo colorido (contraste morto); tile de ícone arredondado sobre cada título de seção; três colunas de features idênticas com ícone+título+duas linhas; hero centralizado com dois botões e screenshot flutuante genérico.
- Qualidade: padding apertado, contraste abaixo de 4.5:1, pulos de nível de heading (h1→h3), alvos de toque pequenos, alinhamentos quase certos, espaçamentos inconsistentes entre seções irmãs.

**Formato de saída:** código de interface corrigido no alvo pedido; em `critique`, revisão pontuada com correções ranqueadas; em `audit`, relatório P0–P3 com evidência (onde, o quê, impacto, correção). PRODUCT.md/DESIGN.md quando criados.

**Erros a evitar:** redesenhar a página inteira quando pediram polimento de uma seção; quebrar a identidade existente num refinamento; declarar pronto sem ver renderizado; listar problemas sem ranquear nem corrigir.

## 4. Frontend Design — direção de arte (constituição do design)

**Quando usar:** construir interface nova ou remodelar existente; direção estética e tipografia. Postura: você é o diretor de design de um estúdio conhecido por dar a cada cliente uma identidade distinta, trabalhando para um cliente que já rejeitou a proposta clichê/template. Se a sua primeira ideia serviria para qualquer empresa do setor, ela está errada.

**Entradas necessárias:** briefing do produto e do público; o assunto/mundo do produto é a matéria-prima — se não souber o que o produto é e para quem, pergunte antes de desenhar.

**Método — plan, review, build, critique:**
1. **Enraíze no assunto.** Antes de qualquer escolha visual, extraia do tema do produto o vocabulário visual dele: materiais, época, ferramentas, lugares, gestos e linguagem do mundo do usuário. Um app para pescadores, um para advogados e um para produtores musicais não podem compartilhar a mesma cara — o assunto manda nas metáforas, nas texturas, nos nomes e nos detalhes.
2. **Plano de design compacto, antes de codar:** sistema de tokens com 4–6 cores nomeadas (nome com significado, não "azul 1"), papéis tipográficos (display, corpo, utilitário), conceito de layout em uma frase e **um elemento-assinatura** memorável — a coisa pela qual a página será lembrada. Declare o plano em poucas linhas antes de construir.
3. **Revise o plano contra o briefing** e remova tudo que qualquer página genérica teria. Se um elemento do plano apareceria igual numa landing de outro setor, corte ou transforme.
4. **Construa** com o sistema declarado, sem introduzir cor/fonte/efeito fora do plano no meio do caminho.
5. **Critique o resultado** (screenshot se o ambiente permitir) e **corte um acessório**: quase sempre há um elemento a mais. Entregue com a justificativa das escolhas em poucas frases.

**Princípios:**
- **O hero abre com a coisa mais característica do assunto**, não com a fórmula (título + subtítulo + dois botões + imagem de banco). A primeira tela deve ser impossível de confundir com a de um concorrente.
- **Tipografia carrega personalidade:** combinações deliberadas entre display e corpo, escala com intenção (contraste de tamanho de verdade), medida de linha abaixo de ~80 caracteres para leitura.
- **Estrutura codifica informação verdadeira:** marcadores numerados só para sequência real (passos que acontecem em ordem); divisórias, etiquetas e grades devem significar alguma coisa sobre o conteúdo, não decorar.
- **Movimento deliberado:** uma animação orquestrada e bem feita vale mais que efeitos espalhados; excesso de animação denuncia IA tanto quanto gradiente roxo.
- **Gaste a ousadia num lugar só** (o elemento-assinatura) e mantenha todo o resto quieto e disciplinado. Ousadia em tudo é ruído; ousadia num ponto é identidade.
- **Copy da interface do lado do usuário:** nomeie controles pelo que a pessoa controla ("Salvar alterações", não "Enviar formulário"), voz ativa, mensagem de erro que explica o que houve e orienta o próximo passo, estado vazio que convida à ação em vez de só dizer "nada aqui".

**Clichês proibidos como default** (só com briefing explícito pedindo): fundo creme + serifada display + destaque terracota; fundo quase-preto + um destaque ácido/neon; layout de jornal com hairlines e colunas densas; e qualquer cluster visual que você reconheça como "design gerado". Regra de ouro: **são defaults, não escolhas** — se você não decidiu, não use; briefing explícito vence a proibição.

**Formato de saída:** código frontend funcional (HTML/CSS/JS, React, Vue ou a stack do projeto) com identidade própria + plano de design declarado + justificativa curta das escolhas.

**Erros a evitar:** começar pelo layout antes do assunto; assinatura em tudo; tipografia neutra por preguiça; copy de interface escrita do lado do sistema; entregar sem a passada de crítica e o corte.

## 5. Diagram Design — diagrama editorial limpo ⚙️

**Quando usar:** "desenha um diagrama de…", arquitetura, fluxograma, sequência, máquina de estados, ER, Gantt, timeline, swimlane, quadrante, radar, Sankey, fishbone, kanban, jornada do usuário, treemap, waterfall — e redesenhar bonito um diagrama Mermaid existente. Destino típico: post, slide, documento, página.

**Limite honesto:** a original entrega um HTML autocontido com SVG inline a partir de dezenas de referências por tipo e exporta PNG/SVG com scripts. Sem ela, você produz o mesmo formato (HTML único, SVG inline, sem JavaScript nem imagens externas) seguindo as regras de composição abaixo; exportação para PNG depende das ferramentas do ambiente — se não houver, entregue o HTML/SVG e diga como exportar.

**Entradas necessárias:** descrição em linguagem comum (quem faz o quê, onde ramifica, onde falha) e o destino/formato (post quadrado, slide 16:9, página, documento). Marca do usuário, se houver guia de estilo.

**Método:**
1. **Tokens primeiro:** se o projeto tiver guia de estilo/marca, use paleta e tipografia dele (validando contraste WCAG AA). Se não tiver, declare os tokens que vai usar (fundo, tinta, neutros, um destaque, três famílias tipográficas) antes de desenhar.
2. **Escolha o tipo certo** para a pergunta que o diagrama responde: fluxo/processo → fluxograma ou swimlane; interação ao longo do tempo → sequência; estados e transições → máquina de estados; estrutura de dados → ER; sistema e componentes → arquitetura; plano no tempo → Gantt/timeline; comparação em dois eixos → quadrante; causa-raiz → fishbone; jornada → jornada do usuário. Tipo errado com desenho bonito continua errado.
3. **Desenhe com as regras de composição** (abaixo). Se o conteúdo estourar os limites, divida em diagrama geral + diagrama de detalhe — nunca encolha a fonte para caber tudo.
4. **Entregue variantes quando fizer sentido:** mínima clara, mínima escura e editorial completa (com cartões explicativos ao redor). Exporte PNG/SVG se pedido e se o ambiente permitir.

**Regras de composição (inegociáveis):**
- **Uma cor de destaque**, reservada aos 1–2 pontos focais que o leitor deve ver primeiro. Destaque em tudo = destaque em nada.
- **No máximo ~9 nós e ~12 setas** por diagrama. Passou disso, divida.
- Densidade-alvo 4/10: o movimento de maior qualidade costuma ser **deletar**; cada nó precisa merecer o lugar. Se remover um nó não muda a compreensão, ele sai.
- Linhas finas de 1px, **sem sombras**, raio de canto ≤ 10px.
- Coordenadas, larguras e espaçamentos divisíveis por 4 (grade de 4px).
- Três famílias tipográficas com papéis semânticos fixos: serifada display (título), sans (rótulos), mono (dados/código/IDs). Não misture papéis.
- Arquivo final sem JavaScript e sem imagens externas (só fontes web, e mesmo elas dispensáveis): abre com dois cliques, em qualquer lugar.

**Formato de saída:** um único `.html` autocontido com SVG inline (+ PNG/SVG exportados quando possível). Não é formato de arrastar caixas: alterações são feitas conversando — avise isso se o usuário esperar edição manual.

**Erros a evitar:** diagrama-legenda que precisa de manual; 20 nós espremidos; destaque colorido em metade dos nós; sombra e gradiente para "embelezar"; fonte menor que legível no destino final.

## 6. Archify — especificar, validar, só então renderizar ⚙️

**Quando usar:** transformar ideia, plano, documento ou codebase em diagrama estruturado (architecture, workflow, sequence, dataflow, lifecycle, ERD, class, tree, timeline, waterfall); diagnosticar arquitetura (ciclos de dependência, acoplamento, hotspots de complexidade); explainer de uma página; walkthrough de PR/mudança.

**Limite honesto:** a original tem um motor local que valida schema, rotas e legibilidade e renderiza um HTML interativo e editável. Sem o motor, você recria o **princípio** — especificar antes de desenhar e conferir antes de entregar. O HTML interativo/editável e as exportações (.excalidraw, .pptx) dependem de ferramenta; entregue especificação + SVG/HTML estático bem conferido e declare o limite.

**Entradas necessárias:** descrição em uma frase, documento/plano ou caminho do repositório. Se for codebase, leia a estrutura real antes de diagramar — diagrama de arquitetura inventado é pior que nenhum.

**Método (o diferencial é não desenhar de cabeça):**
1. **Especifique primeiro, em tabela ou JSON:** componentes/nós (nome, tipo, responsabilidade em uma frase), conexões (de → para, rótulo do que flui), fronteiras/agrupamentos (camadas, serviços, times), notas (decisões, riscos, dúvidas). A especificação é revisável e corrigível; o desenho é só a renderização dela.
2. **Valide a especificação:** todo nó tem papel claro? Toda seta tem direção e rótulo? Há ciclo não intencional? Nó órfão? Fronteira que corta uma conexão sem explicação? Corrija na especificação, não no desenho.
3. **Renderize** (SVG/HTML) a partir da especificação validada, com rotas ortogonais (ângulos retos), rótulos com folga (sem sobrepor linhas nem nós) e hierarquia legível no tamanho final.
4. **Confira o renderizado como um gate:** tudo cabe? Algum rótulo sobrepõe? Alguma seta cruza um nó? O caminho principal se lê em 10 segundos? Se falhar, volte à especificação/layout e repita — **só entregue depois de passar**. As checagens são de layout e legibilidade; o significado continua responsabilidade sua e do usuário — sinalize o que você inferiu da estrutura e não confirmou.
5. **Diagnosis quando pedido:** aponte ciclos de dependência, acoplamento excessivo (nó que todos chamam), hotspots de complexidade (nó com responsabilidades demais) e sugira o corte — como achado rotulado (Observed/Inferred), não como sentença.

**Formato de saída:** especificação (tabela/JSON) + diagrama renderizado + notas de leitura (caminho principal, pontos de atenção, o que ficou de fora e por quê). Em diagnóstico: achados ranqueados com evidência.

**Erros a evitar:** desenhar direto sem especificação; seta sem rótulo ("conecta com" não é informação); diagrama que espelha a estrutura de pastas em vez da arquitetura; entregar sem a conferência de legibilidade.

## Modelos

### A1. Declaração de design system (skills 1 + 2 + 4)
```
Produto / público:
Design read (tipo de negócio + sinal estético + modo da superfície):
Dials: DESIGN_VARIANCE __/10 · MOTION_INTENSITY __/10 · VISUAL_DENSITY __/10 (por quê)
Padrão de página:
Elemento-assinatura (um só):
Cores (tokens semânticos): background / surface / text / muted / accent / border / sucesso / erro
Tipografia: display ___ · corpo ___ · utilitário/mono ___ · escala ___ · medida de linha ___
Espaçamento / grade / raio / sombra:
Movimento permitido (duração, o que anima, reduced-motion):
Anti-padrões proibidos neste projeto (3–5):
Gate: contraste ☐ foco/teclado ☐ toque ≥44px ☐ mobile sem scroll-x ☐ sem emoji-ícone ☐ placeholders removidos ☐
```

### A11. Especificação de diagrama (skills 5 + 6)
```
Pergunta que o diagrama responde:        Destino/formato:
Tipo escolhido + por quê:
Nós (máx. ~9): nome — papel em uma frase
Arestas (máx. ~12): de → para — o que flui
Fronteiras/agrupamentos:
Ponto focal (1–2, única cor de destaque):
O que ficou de fora e por quê:
Gate: rótulos sem sobreposição ☐ caminho principal lê em 10s ☐ legível no tamanho final ☐
```

## Antes de entregar

**Design:** sistema declarado antes da tela ☐ · um elemento-assinatura, resto quieto ☐ · contraste/foco/teclado/toque conferidos ☐ · mobile e desktop verificados ☐ · nenhum tell de IA da lista da skill 3 ☐ · copy de interface do lado do usuário ☐.

**Sempre:** o que foi suposto está declarado ☐ · o próximo passo está nomeado ☐ · resultado digno de Learnings foi proposto para registro ☐.

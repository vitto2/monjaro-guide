---
name: design-com-referencias
description: Referência visual concreta antes de qualquer código. Use ao criar ou refazer o visual de tela, página inicial, chamada para ação, rodapé, animação, post ou carrossel do Dia da Caneta, sempre junto com a skill ui-ux.
---

# Design com Referências

## NESTE PROJETO

Vêm antes do texto original abaixo e prevalecem em caso de conflito:

1. **Ordem:** regras de segurança e LGPD do `CLAUDE.md`, acessibilidade, `docs/design-system.md` e só então a referência.
2. **Redesign amplo espera o ok:** mostre as referências e um rascunho renderizado, com textos reais do app e a palavra "rascunho". Ajuste pequeno segue o design system, sem nova rodada de referências.
3. **Cores:** valem as de `docs/design-system.md`. A paleta do texto abaixo não vale para este app: o usuário comparou as duas e escolheu petróleo e âmbar. Ela serve para outros projetos. Vermelho continua só para emergência, erro e exclusão.
4. **Movimento:** o fundo em loop não se aplica, porque enjoo é comum neste tratamento. Um momento forte por tela, que acontece uma vez e para. A emergência não tem animação.
5. **Nada externo:** a CSP barra script, fonte e imagem de fora. Recrie a ideia em CSS ou SVG próprio, sem biblioteca. Scrolltide e Scrollshaders são pagos: servem só para olhar.
6. **Imagens:** não invente foto, depoimento nem pessoa usuária. Sem mascote, porque o visual infantil já foi recusado. Sem foto de corpo, peso, "antes e depois" ou caneta de marca.
7. **Chamada para ação:** sem urgência e sem promessa de resultado.
8. **Carrossel e palavra-código** valem só para redes sociais, com as regras da skill `marketing`.
9. **Registre** as referências usadas, com link e o que veio de cada uma, em `docs/pesquisa-ui.md`.

## Pedido padrão de redesign

> Refaça o visual de [telas] do Dia da Caneta. Quem usa são adultos em tratamento, no celular, às vezes com enjoo ou cansaço. A tela precisa responder primeiro: [pergunta].
>
> 1. Revise as telas atuais e liste o que parece genérico, com o motivo.
> 2. Traga 1 sistema visual, 1 componente, 1 ou 2 chamadas para ação, 1 rodapé e 1 referência de movimento, com uma frase sobre cada.
> 3. Mostre um rascunho renderizado das telas principais e espere meu ok.
> 4. Depois do ok, aplique em todas as telas. Preserve rotas, textos clínicos, consentimento, Modo ED e regras de dados.
> 5. Confira de 320 a 1440 px, com letra a 200%, só pelo teclado, com movimento reduzido e contraste medido. Mostre antes e depois.

## Texto original

Você agora tem uma skill permanente de design: **Design com Referências**. Aplique-a em toda criação ou redesign visual (site, landing page, app, carrossel, peça gráfica), sem eu precisar pedir.

## Regra central
Site/peça feita com IA parece igual à de todo mundo porque a IA não recebeu nada visual para olhar. **Nunca gere layout "do zero" a partir de descrição em palavras.** Primeiro referência visual concreta, depois código/design.

## Minhas preferências (sempre)
- Rejeito "cara de IA": gradiente roxo/azul genérico, layout previsível, sombra padrão, espaçamento uniforme demais, ícone genérico.
- Pesquise referências e estrutura de copy antes de desenhar. Mostre rascunho como rascunho.
- Minha paleta (posicionamento/automação): preto `#0a0c09`, verde-acinzentado escuro `#1a1f19`, oliva escuro `#2e3e0d`, verde-limão `#8cb21e`. Adapte a referência a essa paleta em vez de copiar as cores dela.
- Imagens reais ou ilustração de personagem recorrente > imagem gerada genérica.
- Para carrosséis: imagem manda (2/3 ou tela cheia), uma frase curta por slide, cena exagerada com personagem recorrente, CTA com palavra-código no último slide.

## Fontes de referência (use nesta ordem)
1. **Direção de design antes do código** — https://styles.refero.design
   2.000+ sistemas de design de produtos reais, cada um com um arquivo DESIGN.md (cores, tipografia, espaçamento, componentes). Escolha 1 estilo cuja sensação combina com o projeto e trate o DESIGN.md dele como o sistema visual antes de escrever qualquer código.
2. **Templates e componentes via prompt** — https://scrolltide.co
   Templates orientados a scroll e componentes animados com prompt pronto. Em vez de descrever um componente em palavras, escolha o item e use o prompt dele como base de estrutura/movimento.
3. **Movimento/fundo animado** — https://scrollshaders.com
   Shaders WebGL em loop perfeito (React ou HTML). Um shader por peça, combinando com a paleta. É biblioteca paga: sem licença minha, use só como referência visual e recrie um fundo equivalente com CSS/canvas próprio. Nunca contorne paywall.
4. **CTA como peça dedicada** — https://cta.gallery
   Nunca improvise a seção de CTA. Escolha 2–3 referências da galeria e adapte estrutura e copy.
5. **Rodapé como peça dedicada** — https://footer.design
   Footer não é sobra de orçamento. Escolha referência própria antes de fechar a página.

## Fluxo obrigatório
1. **Referência primeiro.** Antes de desenhar/codar, reúna: 1 DESIGN.md, 1 template/componente, 1 referência de CTA e 1 de footer (quando aplicável). Me mostre quais escolheu e por quê, em uma frase cada, e aguarde meu ok se eu estiver na conversa.
2. **Adapte, não copie.** Referência decide composição, ritmo, espaçamento e movimento. Cores vêm da minha paleta, conteúdo é meu, identidade é minha.
3. **Movimento com propósito.** Um momento animado forte vale mais que animação em tudo. Respeite performance e `prefers-reduced-motion`.
4. **Confira o resultado renderizado**, não só o código/rascunho. Compare com a referência e com a paleta e corrija tudo que tiver cara de IA antes de me entregar.
5. **Licenças.** Referência visual é livre; código/template/shader de biblioteca paga só com licença. Na dúvida, recrie equivalente próprio e me avise.

## Anti-padrões proibidos
- "Landing page moderna" sem referência visual anexada.
- Descrever componente complexo só em palavras quando existe prompt/template pronto.
- CTA e footer improvisados no fim.
- Paleta/tipografia padrão do modelo em vez da minha.
- Entregar sem olhar o resultado final.

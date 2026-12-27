# PRD: Dia da Caneta

Atualizado em 27/12/2026. Fases em [roadmap.md](roadmap.md).

## Problema

Quem usa tirzepatida aplica uma injeção por semana durante meses. Entre uma consulta e outra, precisa lembrar quando aplicou, em que local, há quanto tempo está na dose atual e como se sentiu. Isso costuma ficar na memória ou espalhado em anotações, e a consulta começa sem um histórico confiável.

## Público

- **Principal:** adultos (18 anos ou mais) no Brasil, com receita de tirzepatida, em caneta ou frasco-ampola. A bula informa que segurança e eficácia não foram estabelecidas em menores de 18 anos.
- **Contexto de uso:** celular, uma mão, poucos minutos, às vezes com enjoo ou cansaço.
- **Atenção especial:** pessoas com histórico ou risco de transtorno alimentar.

## O que o app é e o que não é

É um registro do dia a dia e um relatório para levar à consulta. Não é diagnóstico, prescrição, calculadora de dose, contador de calorias nem ferramenta de metas de peso. **Nunca sugere aumentar ou reduzir a dose.**

## Escopo do MVP e critérios de aceite

| # | Função | Está pronto quando |
|---|---|---|
| 1 | Cadastro | O consentimento para dados de saúde é separado dos termos, desmarcado por padrão e guarda versão e data. Sem ele, nenhum dado de saúde é gravado. O rastreio positivo mostra apoio humano e sugere o Modo ED, sem bloquear. |
| 2 | Tratamento | A pessoa informa apresentação, dose da receita e início. A interface deixa claro que a dose vem da receita. |
| 3 | Aplicações | Registro em até 4 toques. O app sugere alternar o local com base no último registro. |
| 4 | Escalonamento e dose esquecida | Mostra a regra da bula com fonte e status, e só datas calculadas em America/Sao_Paulo. Nenhuma frase diz "aumente", "pode aumentar", "aplique" ou "pule" como orientação do app. |
| 5 | Sintomas | Seis sintomas com intensidade. O app registra sem interpretar: mostra sempre os mesmos sinais de alerta da bula e o acesso à emergência, qualquer que seja o registro. Nunca diz "está tudo bem". |
| 6 | Fome e vontade de comer | Duas escalas de 0 a 10 por dia e um mapa da semana, contada a partir do dia da aplicação. |
| 7 | Proteína | Registro em até 3 toques, sem meta calórica. No Modo ED, os números não aparecem. |
| 8 | Relatório | Período escolhido, legível em preto e branco numa folha A4. Respeita o Modo ED. |
| 9 | Meus dados | Exportar em formato aberto e excluir tudo, com confirmação. Depois de excluir, nenhuma linha da pessoa resta no banco. |

Valem para todas: a página de emergência fica a um toque de qualquer tela; funciona por teclado e leitor de tela; contraste AA; uso a partir de 320 px de largura.

## Primeiro lançamento

Itens 1 a 4 e 9, para um grupo pequeno de convidados. Os itens 5 a 8 vêm depois. O plano está em [lancamento.md](lancamento.md).

## Fora do MVP

**Triagem de sintomas:** decidido em 27/12/2026. Sugerir uma conduta a partir do que a pessoa registrou pode tornar o app um dispositivo médico.

Lote e validade com alertas, lembretes por notificação, WhatsApp, painel para nutricionistas e clínicas, outras medicações, testes de dicas e plano de saída. **Também não coletamos peso:** nenhuma função do MVP precisa dele. O Modo ED já prevê escondê-lo se um dia existir.

## Gratuito e pago

As funções básicas são gratuitas. Extras pagos serão discutidos depois. **Nunca serão pagos:** página de emergência, sinais de alerta, Modo ED, exportar e excluir dados.

## Métricas de uso

Sem SDK de analytics. São contagens agregadas no próprio banco, sem olhar pessoas, e só exibidas para grupos de 10 ou mais:

- contas que registraram ao menos uma aplicação nos últimos 14 dias;
- contas que usaram dois ou mais tipos de registro no mês;
- contas que continuam registrando após 8 semanas.

Não medimos nem otimizamos sequência de dias, tempo de tela ou perda de peso.

## Premissas e dúvidas

- O nome foi escolhido, mas ainda precisa de pesquisa no INPI.
- O SCOFF depende de autorização dos autores (ver [seguranca-clinica.md](seguranca-clinica.md)).
- O registro de sintomas sem interpretação não seria dispositivo médico, segundo o guia da Anvisa. Falta confirmar por escrito (ver [roadmap.md](roadmap.md), antes da Fase 3).

# LGPD

> Este é um mapa de trabalho para a equipe técnica, não um texto jurídico.

Saber que alguém usa este app já sugere uma informação de saúde. Por isso, até o cadastro merece cuidado.

## Dados, finalidade e base legal

| Dado | Finalidade | Sensível | Base legal |
|---|---|---|---|
| E-mail e credenciais (só no Clerk) | Entrar na conta | Indiretamente | Execução de contrato (art. 7º, V) |
| Identificador da conta | Ligar a pessoa aos registros | Indiretamente | Execução de contrato |
| Confirmação de 18 anos ou mais | App só para adultos, por escolha nossa | Não | Execução de contrato |
| Consentimentos: versão, data, revogação | Provar e respeitar a escolha | Não | Obrigação legal |
| Tratamento, doses e aplicações | Histórico e guia de datas | Sim | Consentimento (art. 11, I) |
| Sintomas e intensidade (Fase 3) | Diário e relatório, sem interpretação | Sim | Consentimento |
| Fome, vontade de comer e proteína | Mapa da semana e relatório | Sim | Consentimento |
| Atividade da conta: tipo do evento e data | Perceber e investigar uso indevido | Não | Legítimo interesse (art. 7º, IX) |
| Resultado do rastreio e Modo ED | Oferecer apoio e adaptar a interface | Sim | Consentimento |

**Não coletamos:** CPF, documentos, endereço, data de nascimento, peso, localização, contatos, fotos nem as respostas individuais do rastreio.

A versão pública desta tabela está em `src/content/legal/data-inventory.ts`. Um teste falha se uma coluna do banco não estiver descrita nela.

## Consentimento

- Três caixas separadas e desmarcadas por padrão: guardar dados de saúde, acesso de fora do Brasil (art. 33, VIII) e termos de uso. As três são necessárias para usar o app, e uma versão única prova as três.
- Guardamos a versão do texto e a data. Texto novo pede novo consentimento.
- Revogar é tão fácil quanto aceitar. Ao revogar, o app para de registrar e de mostrar os dados. Os registros ficam guardados, sem uso, até a pessoa excluir em Meus dados, que funciona mesmo sem autorização.
- O texto fica em `src/content/legal/consent.ts`, em rascunho. O servidor confere o consentimento na mesma transação de cada leitura ou gravação.
- Recusar o rastreio de transtorno alimentar não impede o uso.

## Retenção

- Os dados ficam enquanto a conta existir. Excluir a conta apaga tudo em cascata, no banco e no Clerk.
- A atividade da conta é apagada depois de 6 meses, e antes disso se a conta for excluída. O registro não diz o que a pessoa anotou, nem guarda IP ou aparelho. A pessoa vê a lista em Login e segurança.
- O histórico de restauração do Neon guarda os dados por um período após a exclusão. A política promete até 7 dias: não configure mais do que isso.
- Contas sem uso não são apagadas sozinhas, e a prova do consentimento some junto com a conta. É o que o código faz hoje. O motivo está em `docs/juridico.md`.

## Direitos do titular (art. 18)

| Direito | Como atendemos | Situação |
|---|---|---|
| Acesso e portabilidade | Meus dados: arquivo em formato aberto (JSON) com todas as tabelas e os dados do Clerk | Pronto |
| Correção | Editar os próprios registros; trocar o e-mail em Login e segurança | Pronto |
| Exclusão | Meus dados: só os registros de saúde, ou a conta inteira no banco e no Clerk | Pronto |
| Revogação do consentimento | Botão em Conta | Pronto |
| Informação sobre compartilhamento | Lista na política de privacidade | Rascunho |

## Subprocessadores

| Serviço | O que recebe | Onde | Pendência |
|---|---|---|---|
| Clerk | E-mail, sessão, IP. **Nunca dados de saúde** | EUA, [sem escolha de região](https://clerk.com/security) | Transferência pelo art. 33, IX; aceitar o contrato |
| Neon | Todos os registros | São Paulo ([`aws-sa-east-1`](https://neon.com/docs/introduction/regions)) | Aceitar o contrato. Acesso de fora do Brasil pelo art. 33, VIII |
| Hospedagem | Dados em trânsito, IP | A definir em São Paulo. **O contrato precisa aceitar dado de saúde** (`docs/juridico.md`) | Escolha e contrato |

Login só por e-mail no MVP: cada login social seria mais um terceiro. Fontes e ícones são servidos pelo próprio app. Telemetria do Clerk e do Next desligada.

## Medidas técnicas

- Toda consulta filtra pelo usuário da sessão, no servidor. Nunca por um `userId` enviado pelo navegador. O banco repete essa checagem linha a linha.
- O terminal de desenvolvimento do Next mostraria os campos enviados: isso está desligado em `next.config.ts`.
- Dados de saúde não vão para logs, URLs, mensagens de erro, analytics ou metadados do Clerk.
- O service worker guarda só o shell e a página de emergência.
- Exportar e excluir exigem login confirmado nos últimos 10 minutos.
- Respostas com dados pessoais usam `Cache-Control: no-store`.
- Desenvolvimento e testes usam somente dados fictícios.
- Lista completa e plano de resposta a incidentes em `docs/seguranca.md`.

## Pendências

1. Dados de quem oferece o app e do encarregado (variáveis `OPERATOR_*`).
2. Leitura e aprovação dos textos por quem oferece o app.
3. Aprovação do relatório de impacto (`docs/ripd.md`).
4. Contratos com Clerk, Neon e hospedagem.

As dúvidas jurídicas e o que a pesquisa respondeu estão em `docs/juridico.md`.

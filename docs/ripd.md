# Relatório de impacto (RIPD)

> **Rascunho, falta a aprovação de quem oferece o app.** Segue o roteiro da [ANPD](https://www.gov.br/anpd/pt-br/canais_atendimento/agente-de-tratamento/relatorio-de-impacto-a-protecao-de-dados-pessoais-ripd). Atualizado em 29/12/2026, para o primeiro lançamento.

**Por que fazer:** o app trata dados de saúde. A ANPD recomenda o relatório quando pode haver alto risco e pode pedi-lo de quem trata dados sensíveis (LGPD, art. 38).

**Controlador e contato:** os que aparecem na política de privacidade (variáveis `OPERATOR_*`).

## Tratamento

| Ponto | Resposta |
|---|---|
| Do início ao fim | A pessoa cria a conta, autoriza, registra, consulta, baixa e apaga. Nada é coletado de outra fonte |
| Dados e finalidade de cada um | `src/content/legal/data-inventory.ts`, conferido por teste |
| Dados sensíveis | Medicamento, apresentação, doses, aplicações, observações e Modo ED |
| Titulares | Adultos em tratamento. Podem incluir idosos e pessoas com transtorno alimentar, que pedem mais cuidado |
| Crianças e adolescentes | Fora do público. Confirmação de 18 anos no cadastro |
| Volume | 5 a 10 pessoas no primeiro grupo. **Refazer antes de crescer** |
| Compartilhamento | Clerk (login, Estados Unidos), Neon (banco, São Paulo), hospedagem (a definir) |
| Guarda e descarte | Até a pessoa excluir; recuperação do banco por até 7 dias; atividade da conta por 6 meses |

## Bases legais propostas

Contrato para a conta (art. 7º, V), consentimento específico para saúde (art. 11, I), obrigação legal para a prova do consentimento (art. 7º, II) e legítimo interesse para segurança (art. 7º, IX). A transferência do login se apoia no art. 33, IX, com o art. 7º, V. O acesso da Neon e da hospedagem de fora do Brasil, no consentimento específico do art. 33, VIII. Os motivos estão em `docs/juridico.md`.

## Princípios

- **Necessidade:** sem CPF, nascimento, peso, localização ou foto.
- **Transparência:** política com o que cada dado faz e lista de atividade da conta.
- **Livre acesso e qualidade:** baixar, corrigir e excluir pelo app.
- **Não discriminação:** sem perfil, pontuação ou decisão automática.

## Riscos e medidas

| Risco para a pessoa | Chance | Dano | O que reduz | O que sobra |
|---|---|---|---|---|
| Alguém ver o tratamento de outra pessoa | Baixa | Alto | Checagem no servidor e no banco, testes de invasão internos | Falta teste independente |
| Invasão da conta de quem administra | Média | Alto | Usuário restrito no banco | Ligar verificação em duas etapas em tudo |
| Descobrirem que alguém usa o app | Média | Médio | Login sem saúde, e-mail sem citar tratamento | Ligar "Strict" no Clerk |
| Celular compartilhado | Média | Médio | Nada guardado no aparelho, login recente para baixar | Depende da pessoa sair da conta |
| Texto de saúde errado ou velho | Média | Alto | Citação literal, fonte e aviso de revisão | Falta profissional de saúde |
| Acesso de fornecedor fora do Brasil | Baixa | Médio | Dados de saúde em São Paulo | Depende do contrato das empresas; quem retira a autorização precisa excluir para encerrar o acesso |
| Perda dos registros | Baixa | Médio | Recuperação do banco, cópia pelo app | Testar a restauração |
| Adolescente mentir a idade | Média | Médio | Sem anúncio, rede social nem contato entre pessoas | A bula já tem indicação a partir de 10 anos: reavaliar antes de abrir ao público |

**Resultado:** aceitável para uso próprio de quem faz o app. **Não aceitável ainda para convidar pessoas**, até resolver a revisão clínica, a aprovação dos textos, os dados de quem oferece e a verificação em duas etapas. A falta de um advogado é um risco aceito por quem oferece o app, não um risco resolvido.

**Aprovação:** `[PREENCHER: nome e data de quem oferece o app]`.

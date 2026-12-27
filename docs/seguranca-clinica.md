# Segurança clínica

**Status de todo o conteúdo clínico: rascunho.** Nada aqui foi revisado por profissional de saúde.

## O que o app não faz

Não diagnostica, não prescreve, não calcula nem sugere dose, não diz que um sintoma é normal, não manda aplicar nem pular dose e não conclui "está tudo bem".

## Como o conteúdo é escrito

1. Vem da bula oficial. **Nunca é completado de memória**, por pessoa ou por IA. Se a bula não diz, registramos a lacuna.
2. Fica em arquivos de dados versionados, não na lógica nem nas telas.
3. Cada item guarda `id`, texto, apresentação (caneta, frasco ou ambas), fonte (título, seção, URL, data da bula) e status.
4. Status "rascunho": a interface mostra "conteúdo em revisão". Só vira "revisado" com nome, registro profissional e data de quem revisou, conferido com a bula vigente.
5. Bula nova publicada: os itens afetados voltam a "rascunho".

## Fontes lidas

| Código | Documento | Data | SHA-256 (início) |
|---|---|---|---|
| **F-26** | Bula do paciente, Mounjaro (tirzepatida), **frasco-ampola**. [PDF](https://delivery-p137454-e1438138.adobeaemcloud.com/adobe/assets/urn:aaid:aem:7429cff2-5cb5-4c7c-a81e-819fa4361f8c/renditions/original/as/MOUNJARO_Bula_Paciente.pdf) | Aprovada pela Anvisa em 24/03/2026 | `79ab5cbcea6029fe` |
| **C-25** | Bula do paciente, **caneta** de uso único. [PDF](https://bula-anvisa.s3.sa-east-1.amazonaws.com/112600202_paciente.pdf) | Código CDS05JUN25; data de aprovação não consta | `37482f931c376fa6` |
| **P-25** | Bula do profissional, **caneta**. [PDF](https://www.fastmedicamentos.com.br/wp-content/uploads/2025/09/Bula-Mounjaro-Profissional.pdf) | Código CDS05JUN25; data de aprovação não consta | `ea9abac6f2682571` |

**Nenhuma foi baixada do [Bulário Eletrônico](https://consultas.anvisa.gov.br/#/bulario/)**, que bloqueia acesso automático. São cópias em outros sites, e há indício de publicação mais nova (21/05/2026). Alguém precisa baixar as bulas vigentes, da caneta e do frasco, e conferir item por item.

## Regras de tratamento (rascunho)

| Regra | F-26 | C-25 |
|---|---|---|
| Início com 2,5 mg por semana; após 4 semanas, 5 mg (seção 6) | Sim | Sim |
| Aumentos de 2,5 mg após no mínimo 4 semanas na dose atual (seção 6) | Sim | Sim |
| Dose máxima de 15 mg por semana (seção 6). O app recusa número maior, para pegar erro de digitação | Sim | Sim |
| Mudar o dia da semana: ao menos 3 dias (72 h) entre doses (seção 6) | Sim | Sim |
| Dose esquecida: aplicar em até 4 dias (96 h); depois disso, não aplicar e seguir o dia usual (seção 7) | Sim | Sim |
| Local: abdome, coxa ou braço, alternando a cada dose (seção 6) | Braço: parte de trás | Braço: parte superior |

**No app:** `src/content/clinical/rules.ts`, com citações literais conferidas por script contra F-26 (frasco) e C-25 (caneta). Cada pessoa vê a bula da própria apresentação.

**Como mostrar:** a bula fala em aumentar a dose, mas o app não pode sugerir isso. Formato: regra citada com fonte, datas da pessoa e "quem decide é o profissional que acompanha você". Nunca "você já pode aumentar".

**Por que a recusa acima de 15 mg cita a seção 6:** o [guia da Anvisa de outubro de 2026](https://www.gov.br/anvisa/pt-br/centraisdeconteudo/publicacoes/produtos-para-a-saude/manuais/p-r-software.pdf) (item 5.8) trata o bloqueio de dose como função de software médico, a menos que ele só reproduza a bula e informe a fonte e a seção. A mensagem não diz qual dose usar: pede para conferir a receita. Confirme esse enquadramento com o especialista regulatório.

## Sinais de alerta a validar

Extraídos da F-26. A coluna "o que a bula diz" não é o desfecho do app: **o desfecho será definido pelo revisor** e, até lá, é procurar atendimento.

| Sinal | O que a bula diz | Seção |
|---|---|---|
| Reação alérgica: urticária, inchaço repentino sob a pele (olhos e boca), reação generalizada | Interromper o uso e informar o médico; anafilaxia é descrita como grave | 3, 4, 8 |
| Suspeita de pancreatite | Informar o médico e interromper. **Não descreve os sintomas** | 4 |
| Vômito e diarreia que levem à desidratação | Pode reduzir a função renal; aumentar líquidos e falar com o médico | 4 |
| Sintomas gastrointestinais graves | Informar o médico. **Não os descreve** | 4 |
| Pensamentos suicidas, depressão nova ou pior, mudança incomum de humor | Falar imediatamente com o médico | 4 |
| Massa no pescoço, dificuldade para engolir, falta de ar, rouquidão persistente | Conversar com o médico | 4 |
| Sinal de hipoglicemia, sobretudo com insulina ou sulfonilureia | Informar o médico; não dirigir. **Não descreve os sinais** | 4 |
| Diminuição da visão (não aparece na C-25: bulas novas acrescentam sinais) | Condição rara, com possível perda permanente | 8 |
| Doença da vesícula | Informar o médico. **Não descreve os sintomas** | 4 |
| Uso de quantidade maior que a indicada | Procurar rapidamente socorro médico e levar a embalagem; 0800 722 6001 | 9 |
| Anestesia ou sedação marcada | Avisar o médico sobre o uso antes do procedimento | 4 |

**Lacuna crítica:** nenhuma das três bulas descreve os sintomas de pancreatite. O revisor precisa indicar uma segunda fonte oficial. Até lá, a lista de sinais mostrada no app inclui dor abdominal, de qualquer intensidade, como motivo para procurar atendimento, com texto aprovado pelo revisor.

## Sintomas sem triagem (Fase 3)

Decidido em 27/12/2026. O app registra sintomas e **não os interpreta**:

1. A tela mostra **sempre a mesma lista** de sinais de alerta e o acesso à emergência, antes e depois do registro, qualquer que seja o sintoma ou a intensidade.
2. Nada muda conforme a resposta: nem texto, nem cor, nem ordem, nem aviso.
3. A lista termina em procurar atendimento em caso de dúvida. Não existe "está tudo bem", "é normal" nem "é leve".
4. O relatório repete o que foi registrado, sem conclusão.
5. Um teste cobra o item 2: a tela é idêntica para todas as combinações.

Reagir ao registro é o que transformaria o app em triagem. Voltar a isso é mudança de escopo e depende da Anvisa.

## Emergência

Página pública, sem login e gratuita, com SAMU (192) em destaque. O apoio emocional (CVV, 188) entra depois de conferido em fonte oficial.

## Transtorno alimentar

- **SCOFF-BR:** versão brasileira estudada em universitários ([artigo](https://pmc.ncbi.nlm.nih.gov/articles/PMC8639009), corte de 2 respostas positivas). A licença do artigo é não comercial e o app terá extras pagos, então é preciso **autorização escrita dos autores**. As perguntas não entram no repositório antes disso.
- Resultado positivo: apoio humano e sugestão do Modo ED, sem bloquear e sem dar diagnóstico.
- **Modo ED** esconde peso, números de proteína e sequências de dias, inclusive no relatório. Tem teste automatizado.

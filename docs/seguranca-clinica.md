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
| **C-26** | Bula do paciente, **caneta** de uso único, 20 páginas. [PDF](https://bulas-ecommerce.s3.sa-east-1.amazonaws.com/Mounjaro_115124ce-41f6-4e51-b6c6-95f34d336d5d.pdf), [cópia idêntica](https://drogariasp.vteximg.com.br/arquivos/Mounjaro-5mg-Eli-Lilly-4-Seringa-Preenchida-0-5ml-Solucao-Injetavel-Subcutaneo-4-Canetas-887455.pdf) | Código CDS12FEV26; arquivo de 21/05/2026; data de aprovação não consta | `134a3a1be1515279` |
| **PF-26** | Bula do profissional, **frasco**. [PDF](https://delivery-p137454-e1438138.adobeaemcloud.com/adobe/assets/urn:aaid:aem:6e768dd5-47d3-408f-8a92-7934b46cc97f/renditions/original/as/MOUNJARO_Bula_HCP.pdf) | Aprovada pela Anvisa em 24/03/2026 | `9f2ebe37da19b841` |
| **PC-26** | Bula do profissional, **caneta**. [PDF](https://delivery-p137454-e1438138.adobeaemcloud.com/adobe/assets/urn:aaid:aem:5e1b90d0-681c-47a3-8996-2af4f01e5e45/renditions/original/as/Mounjaro_Irma_Bula_HCP.pdf) | Aprovada pela Anvisa em 24/03/2026 | `cb0051d2e4bc264b` |

F-26, PF-26 e PC-26 vêm do servidor de arquivos da própria fabricante. C-26 vem de farmácias. **Nenhuma foi baixada do [Bulário Eletrônico](https://consultas.anvisa.gov.br/#/bulario/)**: ele barra acesso automático, e a barreira não foi contornada. Falta alguém abrir o Bulário e confirmar que C-26 e F-26 ainda são as versões em vigor.

**O que mudou da bula da caneta de 2025 para a de 2026:** o braço passou de "parte superior" para "parte de trás", entrou o alerta de perda de visão e entrou a indicação para diabetes tipo 2 a partir de 10 anos, com máximo de 10 mg. O app continua só para adultos, por escolha nossa.

**Lacuna:** a Anvisa registrou em 18/03/2026 uma caneta de várias doses (Resolução-RE 1.041). Não achamos bula brasileira dela. As citações do app valem para a caneta de uso único.

### Fontes oficiais além da bula

Usadas só onde a bula cita um problema e não descreve os sinais.

| Assunto | Fonte |
|---|---|
| Sinais de pancreatite | [Alerta da Anvisa de 09/02/2026](https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2026/anvisa-emite-alerta-para-risco-de-pancreatite-aguda-associada-ao-uso-indevido-de-canetas-emagrecedoras) |
| Quando a diarreia pede atendimento | [Ministério da Saúde](https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/d/dda) |
| Sinais de hipoglicemia | [Protocolo do diabete tipo 2](https://www.gov.br/conitec/pt-br/midias/protocolos/2026/pcdt-diabete-melito-tipo-2), Portaria SCTIE/MS 13, de 21/02/2026, quadros 9 e 10 |
| Quando ligar 192 | [SAMU](https://www.gov.br/saude/pt-br/composicao/saes/samu-192) |
| Apoio emocional, 188 | [CVV](https://cvv.org.br/) |

## Regras de tratamento (rascunho)

| Regra | F-26 | C-26 |
|---|---|---|
| Início com 2,5 mg por semana; após 4 semanas, 5 mg (seção 6) | Sim | Sim |
| Aumentos de 2,5 mg após no mínimo 4 semanas na dose atual (seção 6) | Sim | Sim |
| Dose máxima de 15 mg por semana, para adultos (seção 6). O app recusa número maior, para pegar erro de digitação | Sim | Sim |
| Mudar o dia da semana: ao menos 3 dias (72 h) entre doses (seção 6) | Sim | Sim |
| Dose esquecida: aplicar em até 4 dias (96 h); depois disso, não aplicar e seguir o dia usual (seção 7) | Sim | Sim |
| Local: abdome, coxa ou parte de trás do braço, alternando a cada dose (seção 6) | Sim | Sim |

**No app:** `src/content/clinical/rules.ts`, com citações literais conferidas por script contra F-26 (frasco) e C-26 (caneta) em 28/12/2026. Cada pessoa vê a bula da própria apresentação.

**Como mostrar:** a bula fala em aumentar a dose, mas o app não pode sugerir isso. Formato: regra citada com fonte, datas da pessoa e "quem decide é o profissional que acompanha você". Nunca "você já pode aumentar".

**Por que a recusa acima de 15 mg cita a seção 6:** o [guia da Anvisa de outubro de 2026](https://www.gov.br/anvisa/pt-br/centraisdeconteudo/publicacoes/produtos-para-a-saude/manuais/p-r-software.pdf) (item 5.8) trata o bloqueio de dose como função de software médico, a menos que ele só reproduza a bula e informe a fonte e a seção. A mensagem não diz qual dose usar: pede para conferir a receita. Confirme esse enquadramento com o especialista regulatório.

## Sinais de alerta a validar

Extraídos da F-26; a C-26 traz os mesmos. A coluna "o que a bula diz" não é o desfecho do app: **o desfecho será definido pelo revisor** e, até lá, é procurar atendimento.

| Sinal | O que a bula diz | Seção |
|---|---|---|
| Reação alérgica: urticária, inchaço repentino sob a pele (olhos e boca), reação generalizada | Interromper o uso e informar o médico; anafilaxia é descrita como grave | 3, 4, 8 |
| Suspeita de pancreatite | Informar o médico e interromper. **Não descreve os sintomas**; o app usa a descrição da Anvisa | 4 |
| Vômito e diarreia que levem à desidratação | Pode reduzir a função renal; aumentar líquidos e falar com o médico | 4 |
| Sintomas gastrointestinais graves | Informar o médico. **Não os descreve** | 4 |
| Pensamentos suicidas, depressão nova ou pior, mudança incomum de humor | Falar imediatamente com o médico | 4 |
| Massa no pescoço, dificuldade para engolir, falta de ar, rouquidão persistente | Conversar com o médico | 4 |
| Sinal de hipoglicemia, sobretudo com insulina ou sulfonilureia | Informar o médico; não dirigir. **Não descreve os sinais**; o app usa o protocolo do Ministério da Saúde | 4 |
| Diminuição da visão (não estava na bula de 2025: bulas novas acrescentam sinais) | Condição rara, com possível perda permanente | 8 |
| Doença da vesícula | Informar o médico. **Não descreve os sintomas** | 4 |
| Uso de quantidade maior que a indicada | Procurar rapidamente socorro médico e levar a embalagem; 0800 722 6001 | 9 |
| Anestesia ou sedação marcada | Avisar o médico sobre o uso antes do procedimento | 4 |

**Pancreatite, lacuna resolvida em 28/12/2026:** nenhuma bula descreve os sintomas, mas o alerta da Anvisa sim: "dor abdominal intensa e persistente, que pode irradiar para as costas e vir acompanhada de náuseas e vômitos". O app mantém a orientação de procurar atendimento também com dor mais fraca.

**Lacunas que continuam:** sinais de doença da vesícula e de problema gastrointestinal grave, sem fonte oficial brasileira encontrada. Dor na barriga e vômito já levam a procurar atendimento.

## Enquanto não há revisor

Decidido em 28/12/2026: sem verba para contratar, a pesquisa em fonte oficial é o máximo que dá para fazer. **Ela não substitui a revisão**, e os itens continuam em rascunho. Até lá, o app pode ser usado por quem o faz, com os próprios dados, sem convidar ninguém. Caminhos de custo baixo:

- farmacêutico da farmácia onde você compra o medicamento, que pode conferir as citações com a bula em papel;
- o profissional que já acompanha você, na próxima consulta: são 17 itens curtos;
- faculdades de farmácia ou medicina com projeto de extensão.

Quem revisar precisa aceitar aparecer com nome, registro e data.

## Sintomas sem triagem (Fase 3)

Decidido em 27/12/2026. O app registra sintomas e **não os interpreta**:

1. A tela mostra **sempre a mesma lista** de sinais de alerta e o acesso à emergência, antes e depois do registro, qualquer que seja o sintoma ou a intensidade.
2. Nada muda conforme a resposta: nem texto, nem cor, nem ordem, nem aviso.
3. A lista termina em procurar atendimento em caso de dúvida. Não existe "está tudo bem", "é normal" nem "é leve".
4. O relatório repete o que foi registrado, sem conclusão.
5. Um teste cobra o item 2: a tela é idêntica para todas as combinações.

Reagir ao registro é o que transformaria o app em triagem. Voltar a isso é mudança de escopo e depende da Anvisa.

## Emergência

Página pública, sem login e gratuita, com SAMU (192) em destaque. O apoio emocional (CVV, 188) aparece junto do sinal sobre pensamentos suicidas.

## Transtorno alimentar

- **SCOFF-BR:** versão brasileira estudada em universitários ([artigo](https://pmc.ncbi.nlm.nih.gov/articles/PMC8639009), corte de 2 respostas positivas). A licença do artigo é não comercial e o app terá extras pagos, então é preciso **autorização escrita dos autores**. As perguntas não entram no repositório antes disso.
- Resultado positivo: apoio humano e sugestão do Modo ED, sem bloquear e sem dar diagnóstico.
- **Modo ED** esconde peso, números de proteína e sequências de dias, inclusive no relatório. Tem teste automatizado.

import { APP, ROUTES } from "@/config/app";
import { operator } from "@/config/operator";
import type { LegalText } from "./document";

/**
 * DRAFT until who offers the app reads and approves it (docs/juridico.md). Describe only what the
 * app does today. The table of data comes from data-inventory.ts, after the "dados" section.
 */
export const PRIVACY: LegalText = {
  title: "Política de privacidade",
  version: "2026-12-29.1-rascunho",
  summary: [
    "Guardamos o mínimo: o seu e-mail para entrar e, só com a sua autorização, o tratamento e as aplicações que você registrar.",
    "Não há publicidade, ferramenta de análise de uso nem venda de dados.",
    "Você baixa uma cópia ou apaga tudo pelo app, de graça, em Conta, Meus dados.",
  ],
  sections: [
    {
      id: "responsavel",
      title: "Quem é responsável pelos seus dados",
      blocks: [
        `O ${APP.name} é oferecido por ${operator("name")}, ${operator("taxId")}, com endereço em ${operator("address")}. Para a LGPD (Lei 13.709/2018), é quem decide como os seus dados são usados, ou seja, o controlador.`,
        `Encarregado pelo tratamento de dados pessoais, para quem você pode escrever: ${operator("privacyContact")}.`,
      ],
    },
    {
      id: "dados",
      title: "Quais dados usamos, para quê e com que base legal",
      blocks: [
        "Dados sobre tratamento, medicamento e aplicações são dados de saúde. A LGPD os trata como sensíveis e pede um cuidado maior. Por isso, eles têm uma autorização só deles, separada destes textos.",
      ],
    },
    {
      id: "nao-coletamos",
      title: "O que não coletamos",
      blocks: [
        "CPF, documentos, endereço, data de nascimento, peso, localização, contatos, fotos ou dados de pagamento.",
        "O diário de sintomas, o registro de fome e proteína e o rastreio de transtorno alimentar ainda não existem no app. Antes de qualquer um deles começar, este texto muda e o app pede uma nova autorização.",
        "O campo de observações é livre. Evite escrever ali dados de outras pessoas ou números de documentos.",
      ],
    },
    {
      id: "uso",
      title: "Como os dados são usados",
      blocks: [
        "Só para mostrar a você os seus próprios registros. Não usamos os seus dados para publicidade, para criar perfis, para vender a terceiros nem para treinar inteligência artificial.",
        "O app compara datas com os prazos da bula, por uma regra fixa. Ele não toma decisões sobre você nem sobre o seu tratamento.",
      ],
    },
    {
      id: "compartilhamento",
      title: "Quem mais recebe dados",
      blocks: [
        "Usamos empresas que trabalham para nós e só podem usar os dados para prestar esse serviço:",
        [
          "Clerk (Estados Unidos): cuida do login. Recebe e-mail, dados de entrada, IP e informações do navegador. Não recebe dados de saúde. Ela usa a Cloudflare para barrar robôs na tela de entrada.",
          "Neon (banco de dados em São Paulo): guarda os seus registros, inclusive os de saúde. É uma empresa dos Estados Unidos.",
          `Hospedagem: ${operator("hosting")}. Por ela passam as páginas que você abre e o seu IP.`,
        ],
        "Fora isso, só entregamos dados se uma lei ou ordem judicial obrigar. Não enviamos nada a planos de saúde, empregadores, farmácias ou fabricantes.",
      ],
    },
    {
      id: "transferencia",
      title: "Dados que saem do Brasil",
      blocks: [
        "Os dados de login ficam nos Estados Unidos, porque a Clerk não oferece servidores no Brasil. Sem eles não há como abrir a conta que você pediu, e a LGPD permite a transferência nesse caso (art. 33, IX, com o art. 7º, V).",
        "Os seus registros de saúde ficam guardados em São Paulo. A Neon e a empresa de hospedagem podem ter equipes e fornecedores em outros países, principalmente nos Estados Unidos, que acessam os sistemas para manter o app no ar. Para isso, pedimos uma autorização só sua e separada das outras (art. 33, VIII), que você retira em Conta.",
        [
          "Quando acontece: por acesso remoto, enquanto os registros existirem. Para encerrar de vez, exclua os registros em Meus dados.",
          "Para quê: guardar, manter e proteger o banco de dados e o app. Nada além disso.",
          "Quem responde: nós decidimos o uso dos dados, e as empresas só podem usá-los para prestar o serviço. As proteções estão na próxima seção.",
          "Seus direitos são os mesmos, onde quer que os dados sejam acessados. Eles estão mais abaixo, com o contato e a forma de reclamar à ANPD.",
        ],
      ],
    },
    {
      id: "protecao",
      title: "Como protegemos",
      blocks: [
        [
          "A conexão com o app e com o banco de dados é criptografada.",
          "O servidor confere quem você é em cada página, e o próprio banco só entrega as linhas da sua conta.",
          "Baixar ou excluir dados pede uma confirmação recente de quem você é.",
          "Em Conta, Login e segurança, você vê os aparelhos conectados e encerra os que não reconhece.",
          "O app anota ações como baixar, excluir ou tentar abrir um registro que não existe, sem dados de saúde. A lista da sua conta aparece em Login e segurança.",
          "Dados de saúde não vão para registros de erro, endereços de páginas nem para o serviço de login.",
          "O app não guarda os seus registros no aparelho. Sem internet, só abre a página de emergência.",
        ],
        "Nenhum sistema é totalmente seguro. Use uma senha só sua, se tiver uma, e saia da conta em aparelhos compartilhados.",
      ],
    },
    {
      id: "prazo",
      title: "Por quanto tempo guardamos",
      blocks: [
        [
          "Registros de saúde: até você excluir. Se você só retirar a autorização, eles ficam guardados, sem uso, até você excluir ou autorizar de novo.",
          "Conta e histórico de autorizações: até você excluir a conta.",
          "Atividade da conta: 6 meses, ou até você excluir a conta.",
          "Contas sem uso: não são apagadas sozinhas. Se isso mudar, avisamos antes.",
          `Recuperação do banco de dados: depois de uma exclusão, uma cópia ainda existe por um período curto e some sozinha. Prazo: ${operator("databaseHistory")}.`,
          "Prova da autorização: é apagada junto com a conta. Não guardamos cópia.",
        ],
      ],
    },
    {
      id: "direitos",
      title: "Seus direitos e como usar cada um",
      blocks: [
        "A LGPD (art. 18) garante, de graça:",
        [
          "Saber se usamos os seus dados e ter acesso a eles: em Meus dados, baixe uma cópia na hora.",
          "Corrigir: edite em Histórico ou em Tratamento. O e-mail da conta você troca em Conta, Login e segurança.",
          "Levar para outro serviço (portabilidade): o arquivo de Meus dados está em formato aberto.",
          "Excluir: em Meus dados, apague só os registros de saúde ou a conta inteira.",
          "Retirar as autorizações: em Conta, com dois toques. Se quiser apagar também o que já foi guardado, use Meus dados.",
          "Saber com quem compartilhamos: está nesta página.",
          "Não autorizar: você pode recusar. Sem a autorização, o app não consegue guardar os seus registros, e a página de emergência continua aberta.",
          "Pedir anonimização, bloqueio ou exclusão do que for desnecessário, ou se opor a um uso: fale com a gente.",
        ],
        `Se preferir pedir por mensagem, ou se não conseguir entrar na conta: ${operator("privacyContact")}. A resposta completa sobre os seus dados sai em até 15 dias (art. 19). Podemos pedir uma confirmação de que a conta é sua.`,
        "Se a resposta não resolver, você pode reclamar à ANPD, a autoridade de proteção de dados, e aos órgãos de defesa do consumidor.",
      ],
    },
    {
      id: "cookies",
      title: "Cookies",
      blocks: [
        "Usamos só o necessário para manter você conectado e o app seguro.",
        { href: ROUTES.cookies, label: "Ler a Política de cookies" },
      ],
    },
    {
      id: "menores",
      title: "Menores de 18 anos",
      blocks: [
        "O app é só para adultos. Se soubermos que uma conta é de uma pessoa com menos de 18 anos, ela será encerrada e os dados, apagados.",
      ],
    },
    {
      id: "incidentes",
      title: "Se houver um incidente de segurança",
      blocks: [
        "Se um incidente puder causar risco ou dano relevante a você, avisamos você e a ANPD no prazo das regras da autoridade. O aviso diz o que aconteceu, quais dados foram atingidos, o que fizemos e o que você pode fazer.",
      ],
    },
    {
      id: "mudancas",
      title: "Mudanças nesta política",
      blocks: [
        "A versão e a data ficam no topo da página. Se mudar o uso dos dados de saúde, o app mostra o texto novo e pede a sua autorização de novo antes de continuar.",
      ],
    },
  ],
};

import { APP, ROUTES } from "@/config/app";
import { operator } from "@/config/operator";
import type { LegalText } from "./document";

/** DRAFT until who offers the app reads and approves it (docs/juridico.md). */
export const TERMS: LegalText = {
  title: "Termos de uso",
  version: "2026-12-29.1-rascunho",
  summary: [
    "O app organiza o que você registra. Ele não é serviço de saúde e não orienta tratamento.",
    "Hoje tudo é gratuito, e não há assinatura.",
    "Você pode encerrar a conta quando quiser, pelo app.",
  ],
  sections: [
    {
      id: "o-que-e",
      title: "O que é o app",
      blocks: [
        `O ${APP.name} é um caderno digital para adultos em tratamento com tirzepatida. Nele você registra o tratamento e as aplicações, vê em que dia da semana está, consulta trechos da bula com a fonte ao lado, baixa os seus dados e os apaga.`,
        `Quem oferece: ${operator("name")}, ${operator("taxId")}, ${operator("address")}.`,
        "O diário de sintomas, o registro de fome e proteína e o relatório para a consulta aparecem como “em breve” e ainda não funcionam.",
      ],
    },
    {
      id: "saude",
      title: "Aviso importante sobre saúde",
      blocks: [
        "O app é uma ferramenta de organização. Ele:",
        [
          "não substitui o acompanhamento médico nem a orientação de outros profissionais de saúde;",
          "não faz diagnóstico;",
          "não prescreve medicamentos;",
          "não determina qual dose é adequada;",
          "não recomenda aumentos nem reduções de dose;",
          "não atende urgências.",
        ],
        "Tudo o que aparece no seu histórico foi informado por você. A dose é a que você copia da sua receita. Quem decide sobre o tratamento é o profissional que acompanha você.",
        "Os trechos da bula são reproduções para consulta e podem ficar desatualizados. Confira sempre a bula que vem com o medicamento.",
        "Em uma emergência, ligue 192 (SAMU).",
        { href: ROUTES.emergency, label: "Abrir a página de emergência" },
      ],
    },
    {
      id: "conta",
      title: "Sua conta",
      blocks: [
        "Para criar uma conta, você precisa ter 18 anos ou mais e um e-mail seu. Antes de começar, o app pede o seu aceite destes termos e guarda a versão e a data. A conta é pessoal: não compartilhe o acesso e avise se perceber um uso que não é seu.",
        "Você encerra a conta em Conta, Meus dados. A exclusão vale na hora e não pode ser desfeita.",
      ],
    },
    {
      id: "voce",
      title: "O que cabe a você",
      blocks: [
        [
          "Informar os dados com cuidado e corrigir o que estiver errado.",
          "Não usar o app no lugar de uma consulta ou de um atendimento.",
          "Não registrar dados de saúde de outra pessoa sem que ela saiba e concorde.",
          "Não tentar acessar contas de outras pessoas, sobrecarregar o serviço nem burlar as proteções.",
        ],
      ],
    },
    {
      id: "nos",
      title: "O que cabe a nós",
      blocks: [
        [
          "Manter o app funcionando como descrito aqui e corrigir falhas.",
          "Proteger os seus dados, como explica a Política de privacidade.",
          "Mostrar a fonte dos textos de saúde e dizer quando ainda não foram revisados.",
          "Responder aos seus contatos.",
        ],
        { href: ROUTES.privacy, label: "Ler a Política de privacidade" },
      ],
    },
    {
      id: "disponibilidade",
      title: "Disponibilidade e manutenção",
      blocks: [
        "O app depende de internet e de serviços de outras empresas, então pode ficar fora do ar para manutenção ou por falha. Não use o app como única anotação das suas aplicações: baixe uma cópia de vez em quando.",
        `Se o app for encerrado, avisamos ${operator("closingNotice")}, para você baixar os seus dados.`,
      ],
    },
    {
      id: "pagamento",
      title: "Preço, assinatura, cancelamento e reembolso",
      blocks: [
        "Hoje o app é gratuito: não há planos, cobrança, assinatura nem anúncios, e não pedimos dados de pagamento. Por isso, não existe nada a cancelar ou reembolsar.",
        "Se algum recurso passar a ser pago, o preço total, o período, a renovação e a forma de cancelar aparecerão antes da contratação, e nada será cobrado sem você aceitar. Em compras pela internet, a lei garante desistir em até 7 dias e receber de volta o que pagou (Código de Defesa do Consumidor, art. 49).",
        "A página de emergência, o Modo ED, baixar os seus dados e excluir a conta continuam gratuitos.",
      ],
    },
    {
      id: "suporte",
      title: "Contato e suporte",
      blocks: [`Dúvidas, problemas e reclamações: ${operator("contactEmail")}.`],
    },
    {
      id: "responsabilidade",
      title: "Responsabilidade",
      blocks: [
        "Respondemos pelos danos que causarmos, nos termos do Código de Defesa do Consumidor, do Marco Civil da Internet e da LGPD. Nada aqui retira ou diminui os direitos que essas leis garantem a você.",
        "Não controlamos as decisões de tratamento, a exatidão do que você registra nem falhas do seu aparelho ou da sua internet.",
      ],
    },
    {
      id: "suspensao",
      title: "Suspensão de contas",
      blocks: [
        "Podemos suspender uma conta que coloque em risco outras pessoas ou o serviço, ou que seja de alguém com menos de 18 anos. Sempre que possível, avisamos antes, explicamos o motivo e damos a chance de responder. O direito de receber uma cópia dos seus dados continua.",
      ],
    },
    {
      id: "propriedade",
      title: "Propriedade intelectual",
      blocks: [
        "O que você registra é seu. O nome, o visual e os textos próprios do app pertencem a quem o oferece. Os trechos de bula pertencem aos seus titulares e aparecem como citação, com a fonte. O app não tem ligação com fabricantes de medicamentos.",
      ],
    },
    {
      id: "mudancas",
      title: "Mudanças nestes termos",
      blocks: [
        "A versão e a data ficam no topo da página. Quando estes termos mudam, o app mostra o aviso e pede o seu aceite de novo antes de continuar. Se você não concordar, pode baixar os seus dados e encerrar a conta.",
      ],
    },
    {
      id: "lei",
      title: "Lei e foro",
      blocks: [
        "Vale a lei brasileira. Você pode propor uma ação na cidade onde mora (Código de Defesa do Consumidor, art. 101, I).",
      ],
    },
  ],
};

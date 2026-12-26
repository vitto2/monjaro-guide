import type { Metadata } from "next";
import { LegalDraft } from "@/components/legal-draft";

export const metadata: Metadata = { title: "Privacidade" };

const TOPICS = [
  "Quais dados são coletados e para que serve cada um",
  "Por que dados de saúde pedem um consentimento separado, e como retirar esse consentimento",
  "Quais empresas processam dados: Clerk (login, nos Estados Unidos), Neon (banco de dados) e a hospedagem, ainda não definida",
  "Por quanto tempo os dados ficam guardados, inclusive em cópias de segurança",
  "Como acessar, corrigir, exportar e excluir seus dados",
  "Como falar com a pessoa responsável pela proteção de dados",
] as const;

export default function PrivacyPage() {
  return (
    <LegalDraft
      title="Política de privacidade"
      intro="O app guarda o necessário para você entrar na conta e, só com a sua autorização, os dados do tratamento e das aplicações que você registrar. Não há ferramentas de publicidade ou de análise de uso."
      topics={TOPICS}
    />
  );
}

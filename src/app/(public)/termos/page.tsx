import type { Metadata } from "next";
import { LegalDraft } from "@/components/legal-draft";

export const metadata: Metadata = { title: "Termos de uso" };

const TOPICS = [
  "Para quem o app foi feito: adultos com receita médica",
  "O que o app não faz: diagnóstico, prescrição e sugestão de dose",
  "Responsabilidades de quem usa e de quem oferece o app",
  "O que é gratuito e o que poderá ser pago",
  "Como encerrar a conta",
] as const;

export default function TermsPage() {
  return (
    <LegalDraft
      title="Termos de uso"
      intro="O app é um registro pessoal para apoiar a conversa com o profissional que acompanha você. Ele não substitui consulta, receita nem atendimento de urgência."
      topics={TOPICS}
    />
  );
}

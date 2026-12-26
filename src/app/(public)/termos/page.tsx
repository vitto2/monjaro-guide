import type { Metadata } from "next";
import { LegalDocument } from "@/components/legal-document";
import { TERMS } from "@/content/legal/terms";

export const metadata: Metadata = { title: TERMS.title };

export default function TermsPage() {
  return <LegalDocument text={TERMS} />;
}

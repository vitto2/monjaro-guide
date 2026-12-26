import { Compass } from "lucide-react";
import type { Metadata } from "next";
import { ButtonLink } from "@/components/button-link";
import { PageHeader } from "@/components/page-header";
import { SiteShell } from "@/components/site-shell";
import { ROUTES } from "@/config/app";

export const metadata: Metadata = { title: "Página não encontrada" };

export default function NotFound() {
  return (
    <SiteShell>
      <div className="flex flex-col gap-6">
        <PageHeader title="Página não encontrada" icon={Compass} />
        <p>O endereço pode ter mudado ou estar incompleto.</p>
        <ButtonLink href={ROUTES.home}>Voltar ao início</ButtonLink>
      </div>
    </SiteShell>
  );
}

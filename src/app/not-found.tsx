import type { Metadata } from "next";
import { ButtonLink } from "@/components/button-link";
import { SiteShell } from "@/components/site-shell";
import { ROUTES } from "@/config/app";

export const metadata: Metadata = { title: "Página não encontrada" };

export default function NotFound() {
  return (
    <SiteShell>
      <div className="flex flex-col items-start gap-4">
        <h1 className="text-title font-bold">Página não encontrada</h1>
        <p>O endereço pode ter mudado ou estar incompleto.</p>
        <ButtonLink href={ROUTES.home}>Voltar ao início</ButtonLink>
      </div>
    </SiteShell>
  );
}

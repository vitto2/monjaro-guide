import { CloudOff } from "lucide-react";
import type { Metadata } from "next";
import { ROUTES } from "@/config/app";
import { buttonClass } from "@/components/button-link";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = { title: "Sem conexão", robots: { index: false } };

export default function OfflinePage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Você está sem conexão" icon={CloudOff} />
      <p className="max-w-[60ch]">
        Seus registros não ficam guardados neste aparelho, então esta página precisa de internet.
        Conecte e abra de novo.
      </p>
      <p className="max-w-[60ch]">A página de emergência abre mesmo sem conexão.</p>
      <a href={ROUTES.emergency} className={buttonClass("secondary")}>
        Abrir emergência
      </a>
    </div>
  );
}

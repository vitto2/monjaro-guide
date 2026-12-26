import type { Metadata } from "next";
import { ROUTES } from "@/config/app";
import { buttonClass } from "@/components/button-link";

export const metadata: Metadata = { title: "Sem conexão", robots: { index: false } };

export default function OfflinePage() {
  return (
    <div className="flex flex-col items-start gap-4">
      <h1 className="text-title font-bold">Você está sem conexão</h1>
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

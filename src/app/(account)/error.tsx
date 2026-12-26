"use client";

import { CloudOff } from "lucide-react";
import { buttonClass } from "@/components/button-link";
import { PageHeader } from "@/components/page-header";

/** Never shows or logs the error itself: it could carry personal data. */
export default function AccountError({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Não foi possível abrir esta página" icon={CloudOff} />
      <p className="max-w-[60ch]">
        O problema é nosso, não seu. Tente de novo em alguns instantes. A página de emergência
        continua disponível no topo da tela.
      </p>
      <button type="button" onClick={reset} className={buttonClass("primary")}>
        Tentar de novo
      </button>
    </div>
  );
}

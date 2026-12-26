import { SignOutButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import type { Metadata } from "next";
import { buttonClass } from "@/components/button-link";
import { requireCurrentUser } from "@/server/auth/current-user";

export const metadata: Metadata = { title: "Painel" };

export default async function DashboardPage() {
  await auth.protect();
  await requireCurrentUser();

  return (
    <div className="flex flex-col items-start gap-6">
      <h1 className="text-title font-bold">Sua conta está pronta</h1>
      <p className="max-w-[60ch] text-pretty">
        Aqui vai aparecer a sua semana, a partir do dia da caneta. O registro do tratamento e das
        aplicações chega na próxima versão, e nenhum dado de saúde foi pedido até agora.
      </p>
      <SignOutButton>
        <button type="button" className={buttonClass("secondary")}>
          Sair da conta
        </button>
      </SignOutButton>
    </div>
  );
}

"use client";

import { useReverification } from "@clerk/nextjs";
import { isReverificationCancelledError } from "@clerk/nextjs/errors";
import { Download, LoaderCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { buttonClass } from "@/components/button-link";
import { ConfirmAction } from "@/components/confirm-action";
import { ROUTES } from "@/config/app";
import { deleteMyAccount, downloadMyData, eraseMyRecords } from "./actions";

const TRY_AGAIN = "Não deu certo desta vez. Tente de novo em alguns instantes.";

/** Runs one action, and keeps quiet when the person closes the identity check. */
function useProblem() {
  const [problem, setProblem] = useState<string | null>(null);
  const attempt = async (run: () => Promise<string | void>) => {
    setProblem(null);
    try {
      setProblem((await run()) ?? null);
    } catch (error) {
      if (!isReverificationCancelledError(error)) setProblem(TRY_AGAIN);
    }
  };
  return { problem, attempt };
}

function Problem({ children }: { children: string | null }) {
  return (
    <div role="alert">
      {children && <p className="animate-rise font-semibold text-emergency">{children}</p>}
    </div>
  );
}

function saveFile(content: string) {
  const url = URL.createObjectURL(new Blob([content], { type: "application/json" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "meus-dados.json";
  link.click();
  // The browser still needs the address while it saves.
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}

export function DownloadMyData() {
  const download = useReverification(downloadMyData);
  const { problem, attempt } = useProblem();
  const [pending, start] = useTransition();
  return (
    <>
      <button
        type="button"
        disabled={pending}
        onClick={() =>
          start(() =>
            attempt(async () => {
              const result = await download();
              if (result && "file" in result) saveFile(result.file);
            }),
          )
        }
        className={buttonClass("primary")}
      >
        {pending ? (
          <LoaderCircle
            aria-hidden="true"
            className="size-5 shrink-0 animate-spin motion-reduce:hidden"
          />
        ) : (
          <Download aria-hidden="true" className="size-5 shrink-0" />
        )}
        {pending ? "Preparando…" : "Baixar meus dados"}
      </button>
      <Problem>{problem}</Problem>
    </>
  );
}

export function EraseMyRecords() {
  const router = useRouter();
  const erase = useReverification(eraseMyRecords);
  const { problem, attempt } = useProblem();
  return (
    <>
      <ConfirmAction
        action={() =>
          attempt(async () => {
            if (await erase()) router.push(`${ROUTES.onboarding}?excluido=1`);
          })
        }
        summary="Excluir registros de saúde"
        confirmLabel="Excluir registros"
      >
        Isto apaga o tratamento, as doses, todas as aplicações e a escolha do Modo ED, e retira a
        sua autorização. Não dá para desfazer. Se quiser guardar uma cópia, baixe seus dados antes.
      </ConfirmAction>
      <Problem>{problem}</Problem>
    </>
  );
}

export function DeleteMyAccount() {
  const close = useReverification(deleteMyAccount);
  const { problem, attempt } = useProblem();
  return (
    <>
      <ConfirmAction
        action={() =>
          attempt(async () => {
            const result = await close();
            if (!result || !("closed" in result)) return;
            if (!result.closed)
              return "Seus registros foram apagados, mas o login não foi encerrado. Tente excluir de novo.";
            window.location.replace(ROUTES.accountDeleted);
          })
        }
        summary="Excluir minha conta"
        confirmLabel="Excluir conta e dados"
      >
        Isto apaga todos os seus registros e o seu login. Não dá para desfazer. Se quiser guardar
        uma cópia, baixe seus dados antes.
      </ConfirmAction>
      <Problem>{problem}</Problem>
    </>
  );
}

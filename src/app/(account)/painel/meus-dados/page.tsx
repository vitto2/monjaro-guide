import { auth } from "@clerk/nextjs/server";
import { FolderDown } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { PageHeader } from "@/components/page-header";
import { ROUTES } from "@/config/app";
import { DeleteMyAccount, DownloadMyData, EraseMyRecords } from "./my-data";

export const metadata: Metadata = { title: "Meus dados" };

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col items-start gap-3">
      <h2 className="text-section font-semibold">{title}</h2>
      {children}
    </section>
  );
}

/** Open to anyone with an account, even without the health data consent. */
export default async function MyDataPage() {
  await auth.protect();
  return (
    <div className="flex flex-col gap-10">
      <PageHeader title="Meus dados" icon={FolderDown}>
        <p>
          Baixar e excluir são gratuitos. Por segurança, o app pode pedir para confirmar quem é.
        </p>
      </PageHeader>

      <Section title="Baixar uma cópia">
        <p className="max-w-[60ch] text-pretty">
          Um arquivo com tudo o que o app guarda sobre você, em formato aberto (JSON), que outros
          sistemas conseguem ler. Ele tem dados de saúde: guarde em um lugar seguro.
        </p>
        <DownloadMyData />
      </Section>

      <Section title="Excluir só os registros de saúde">
        <p className="max-w-[60ch] text-pretty">
          Sua conta continua aberta, e você pode começar de novo quando quiser. Fica guardado apenas
          o histórico das suas autorizações, com versão e data.
        </p>
        <EraseMyRecords />
      </Section>

      <Section title="Excluir a conta">
        <p className="max-w-[60ch] text-pretty">
          Apaga os registros, o histórico de autorizações e o seu e-mail de entrada.
        </p>
        <DeleteMyAccount />
      </Section>

      <p className="max-w-[60ch] text-pretty text-muted">
        Para corrigir um registro, abra Histórico ou Tratamento. Para trocar o e-mail, abra{" "}
        <Link
          href={ROUTES.security}
          className="font-semibold text-primary underline underline-offset-4"
        >
          Login e segurança
        </Link>
        . Os outros direitos e o contato estão na{" "}
        <a
          href={ROUTES.privacy}
          className="font-semibold text-primary underline underline-offset-4"
        >
          Política de privacidade
        </a>
        .
      </p>
    </div>
  );
}

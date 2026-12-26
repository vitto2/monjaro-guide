import { FileText, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { PLACEHOLDER } from "@/config/operator";
import type { Block, LegalText } from "@/content/legal/document";
import { PageHeader } from "./page-header";
import { ReviewNotice } from "./review-notice";

/** Highlights the facts that are still missing, so nobody mistakes them for text. */
export function Filled({ children }: { children: string }) {
  return children.split(PLACEHOLDER).map((part, index) =>
    PLACEHOLDER.test(part) ? (
      <mark key={index} className="rounded bg-notice px-1 text-notice-text">
        {part}
      </mark>
    ) : (
      part
    ),
  );
}

function LegalBlock({ block }: { block: Block }) {
  if (typeof block === "string")
    return (
      <p className="max-w-[60ch] text-pretty">
        <Filled>{block}</Filled>
      </p>
    );
  if ("href" in block)
    return (
      <p>
        <a
          href={block.href}
          className="inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4"
        >
          {block.label}
        </a>
      </p>
    );
  return (
    <ul className="max-w-[60ch] list-disc space-y-2 pl-5 text-pretty">
      {block.map((item) => (
        <li key={item}>
          <Filled>{item}</Filled>
        </li>
      ))}
    </ul>
  );
}

/** "extra" adds what is not plain text, such as a table of data, after the section with that id. */
export function LegalDocument({
  text,
  icon = FileText,
  extra = {},
  children,
}: {
  text: LegalText;
  icon?: LucideIcon;
  extra?: Record<string, ReactNode>;
  children?: ReactNode;
}) {
  return (
    <article className="flex flex-col gap-8">
      <PageHeader title={text.title} icon={icon}>
        <p>Versão {text.version}</p>
      </PageHeader>
      <ReviewNotice title="Revisar com advogado">
        Este é um rascunho. Os trechos destacados esperam uma informação de quem oferece o app.
      </ReviewNotice>
      <section aria-labelledby="resumo" className="card p-5">
        <h2 id="resumo" className="text-section font-semibold">
          Em resumo
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-pretty">
          {text.summary.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
      {children}
      <nav aria-labelledby="indice">
        <h2 id="indice" className="text-section font-semibold">
          Nesta página
        </h2>
        <ul className="mt-2 grid gap-x-6 sm:grid-cols-2">
          {text.sections.map(({ id, title }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className="inline-flex min-h-11 items-center text-primary underline underline-offset-4"
              >
                {title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {text.sections.map(({ id, title, blocks }) => (
        <section key={id} aria-labelledby={id} className="flex flex-col gap-3">
          <h2 id={id} tabIndex={-1} className="scroll-mt-20 text-section font-semibold">
            {title}
          </h2>
          {blocks.map((block, index) => (
            <LegalBlock key={index} block={block} />
          ))}
          {extra[id]}
        </section>
      ))}
    </article>
  );
}

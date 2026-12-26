import { FileClock } from "lucide-react";
import type { ClinicalItem } from "@/content/clinical/schema";
import { formatDate } from "@/lib/dates";

/** A word-for-word quote with its source. The status is always next to a draft. */
export function LeafletRule({ rule }: { rule: ClinicalItem }) {
  const { source } = rule;
  return (
    <figure className="flex flex-col items-start gap-3 card p-5">
      {rule.review.status === "draft" && (
        <p className="inline-flex items-center gap-2 rounded-md bg-notice px-2.5 py-1 text-sm font-semibold text-notice-text">
          <FileClock aria-hidden="true" className="size-4 shrink-0" />
          Conteúdo em revisão
        </p>
      )}
      <blockquote className="max-w-[60ch] border-l-2 border-primary pl-4 text-pretty">
        “{rule.text}”
      </blockquote>
      <figcaption className="text-sm text-muted">
        <a
          href={source.url}
          rel="noreferrer"
          className="inline-flex min-h-11 items-center text-primary underline underline-offset-4"
        >
          {source.title}
        </a>
        <span className="block">
          {rule.section}.{" "}
          {source.documentDate
            ? `Aprovada pela Anvisa em ${formatDate(source.documentDate)}.`
            : "O documento não informa a data de aprovação."}
        </span>
        {rule.review.status === "draft" && (
          <span className="block">
            Ainda não foi conferido por um profissional de saúde. Confira com a bula do seu
            medicamento.
          </span>
        )}
      </figcaption>
    </figure>
  );
}

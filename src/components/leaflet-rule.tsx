import type { ClinicalItem } from "@/content/clinical/schema";
import { formatDate } from "@/lib/dates";
import { ReviewNotice } from "./review-notice";

/** A word-for-word quote with its source. The status is always next to a draft. */
export function LeafletRule({ rule }: { rule: ClinicalItem }) {
  const { source } = rule;
  return (
    <figure className="flex flex-col gap-3">
      <blockquote className="max-w-[60ch] border-l-4 border-control pl-4 text-pretty">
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
      </figcaption>
      {rule.review.status === "draft" && (
        <ReviewNotice title="Conteúdo em revisão">
          Ainda não foi conferido por um profissional de saúde. Confira com a bula do seu
          medicamento.
        </ReviewNotice>
      )}
    </figure>
  );
}

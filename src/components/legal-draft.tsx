import { ReviewNotice } from "./review-notice";

/** Placeholder for legal pages: lists the topics a lawyer must write, without legal wording. */
export function LegalDraft({
  title,
  intro,
  topics,
}: {
  title: string;
  intro: string;
  topics: readonly string[];
}) {
  return (
    <article className="flex flex-col gap-6">
      <h1 className="text-title font-bold">{title}</h1>
      <ReviewNotice title="Revisar com advogado">
        Este é um rascunho e não vale como documento jurídico.
      </ReviewNotice>
      <p className="max-w-[60ch] text-pretty">{intro}</p>
      <div>
        <h2 className="text-section font-bold">O que este documento vai explicar</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          {topics.map((topic) => (
            <li key={topic}>{topic}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

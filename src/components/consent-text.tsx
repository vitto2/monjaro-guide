import { HEALTH_CONSENT } from "@/content/legal/consent";
import { isDraft } from "@/content/legal/document";
import { ReviewNotice } from "./review-notice";

export function ConsentText() {
  return (
    <section aria-label="Autorização para dados de saúde" className="flex flex-col gap-5">
      <dl className="divide-y divide-border">
        {[...HEALTH_CONSENT.topics, HEALTH_CONSENT.transfer].map(({ title, text }) => (
          <div
            key={title}
            className="grid gap-x-6 gap-y-1 py-4 first:pt-0 sm:grid-cols-[11rem_1fr]"
          >
            <dt className="font-display text-lg leading-tight font-semibold">{title}</dt>
            <dd className="text-pretty">{text}</dd>
          </div>
        ))}
      </dl>
      {isDraft(HEALTH_CONSENT) && (
        <ReviewNotice title="Texto em rascunho">
          Falta a aprovação de quem oferece o app. Se o texto mudar, o app pede sua autorização de
          novo.
        </ReviewNotice>
      )}
    </section>
  );
}

import { HEALTH_CONSENT } from "@/content/legal/consent";
import { ReviewNotice } from "./review-notice";

export function ConsentText() {
  return (
    <section aria-label="Autorização para dados de saúde" className="flex flex-col gap-4">
      <ReviewNotice title="Revisar com advogado">
        Este texto é um rascunho. Se ele mudar, o app pede sua autorização de novo.
      </ReviewNotice>
      <dl className="divide-y divide-border">
        {HEALTH_CONSENT.topics.map(({ title, text }) => (
          <div key={title} className="py-3 sm:grid sm:grid-cols-[11rem_1fr] sm:gap-4">
            <dt className="font-semibold">{title}</dt>
            <dd className="text-pretty">{text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

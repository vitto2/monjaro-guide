import { Archive, CalendarHeart, MapPin, Undo2 } from "lucide-react";
import { HEALTH_CONSENT } from "@/content/legal/consent";
import { IconBadge } from "./icon-badge";
import { ReviewNotice } from "./review-notice";

/** Same order as the topics of the text. */
const ICONS = [Archive, CalendarHeart, MapPin, Undo2] as const;

export function ConsentText() {
  return (
    <section aria-label="Autorização para dados de saúde" className="flex flex-col gap-5">
      <dl className="flex flex-col gap-5">
        {HEALTH_CONSENT.topics.map(({ title, text }, index) => (
          <div key={title} className="flex flex-wrap gap-4">
            <dt className="contents">
              <IconBadge icon={ICONS[index] ?? Archive} />
              <span className="sr-only">{title}</span>
            </dt>
            <dd className="min-w-0 flex-1 basis-44 text-pretty">
              <span aria-hidden="true" className="block font-display font-semibold">
                {title}
              </span>
              {text}
            </dd>
          </div>
        ))}
      </dl>
      <ReviewNotice title="Revisar com advogado">
        Este texto é um rascunho. Se ele mudar, o app pede sua autorização de novo.
      </ReviewNotice>
    </section>
  );
}

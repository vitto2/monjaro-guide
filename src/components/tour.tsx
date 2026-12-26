"use client";

import { BookOpen } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode, type TouchEvent } from "react";
import { SITES } from "@/lib/records";
import { buttonClass } from "./button-link";
import { DateTimeline } from "./date-timeline";
import { SitePicture } from "./illustrations";
import { SavedMessage } from "./saved-notice";
import { WeekArcExample } from "./week-arc";

/** The record screen in small: the three sites light up in turn, one is chosen, and it is saved. */
function RecordExample() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3 text-foreground">
      <div className="grid grid-cols-3 gap-2">
        {SITES.map(({ value, label }, index) => (
          <div
            key={value}
            data-mark-demo
            style={{ "--mark-delay": `${300 + index * 250}ms` } as React.CSSProperties}
            className="relative flex min-w-0 flex-col items-center gap-2 rounded-xl bg-surface px-1 py-4 text-center"
          >
            <SitePicture site={value} className="h-28 max-w-full" />
            <span className="max-w-full font-display text-[min(0.875rem,3.6vw)] leading-tight font-semibold">
              {label}
            </span>
            {index === 1 && (
              <span className="absolute inset-0 animate-appear rounded-xl ring-3 ring-deep-passed [animation-delay:1100ms]" />
            )}
          </div>
        ))}
      </div>
      <div className="animate-rise text-left [animation-delay:1400ms]">
        <SavedMessage drawDelay={1600} />
      </div>
    </div>
  );
}

function LeafletExample() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-5 card p-5 text-left text-foreground">
      <DateTimeline
        entries={[
          { label: "Última aplicação", text: "Quinta-feira", isNow: false },
          { label: "Agora", text: "Sábado", isNow: true },
          { label: "7 dias depois", text: "Quinta-feira", isNow: false },
        ]}
      />
      <p className="flex animate-rise items-center gap-3 border-t border-border pt-4 font-semibold text-primary [animation-delay:700ms]">
        <BookOpen aria-hidden="true" strokeWidth={1.75} className="size-6 shrink-0" />
        Texto da bula, com a fonte
      </p>
    </div>
  );
}

const SLIDES: { title: string; text: string; picture: ReactNode }[] = [
  {
    title: "Veja em que dia da sua semana você está",
    text: "A contagem começa na sua última aplicação, não na segunda-feira.",
    picture: <WeekArcExample />,
  },
  {
    title: "Registre em poucos toques",
    text: "Toque no local e salve. A data, a hora e a dose da receita já vêm preenchidas.",
    picture: <RecordExample />,
  },
  {
    title: "A bula ao lado das suas datas",
    text: "O app mostra o que a bula diz. Quem decide sobre a sua dose é o profissional que acompanha você.",
    picture: <LeafletExample />,
  },
];

const PARAM = "parte";
const SWIPE = 50;

/**
 * Presentation of the app. Each part is an entry in the browser history, so the phone's back
 * button returns to the previous one. Nothing is saved about who has seen it.
 */
export function Tour({ done }: { done: { href: string; label: string } }) {
  const requested = Number(useSearchParams().get(PARAM));
  const index = SLIDES[requested - 1] ? requested - 1 : 0;
  const [shown, setShown] = useState({ index, direction: "none" });
  if (shown.index !== index)
    setShown({ index, direction: index > shown.index ? "forward" : "back" });

  const heading = useRef<HTMLHeadingElement>(null);
  const touch = useRef({ x: 0, y: 0 });
  const { title, text, picture } = SLIDES[index]!;
  const isLast = index === SLIDES.length - 1;

  // Screen readers announce the new part, and everyone sees it from the top, picture included.
  useEffect(() => {
    if (shown.direction === "none") return;
    heading.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [shown]);

  const show = (next: number) => {
    if (SLIDES[next]) window.history.pushState(null, "", `?${PARAM}=${next + 1}`);
  };
  const onTouchEnd = ({ changedTouches }: TouchEvent) => {
    const end = changedTouches[0];
    if (!end) return;
    const x = end.clientX - touch.current.x;
    const y = end.clientY - touch.current.y;
    if (Math.abs(x) > SWIPE && Math.abs(x) > 2 * Math.abs(y)) show(index + (x < 0 ? 1 : -1));
  };

  return (
    <section
      data-deep
      aria-label="Apresentação do app"
      onTouchStart={({ touches }) => {
        const start = touches[0];
        if (start) touch.current = { x: start.clientX, y: start.clientY };
      }}
      onTouchEnd={onTouchEnd}
      className="-mx-4 -mt-6 flex min-h-[calc(100svh-3.75rem)] touch-pan-y flex-col gap-6 overflow-x-clip bg-deep px-4 pt-2 pb-6 text-surface md:mx-0 md:mt-0 md:min-h-[40rem] md:rounded-xl md:px-8 md:pt-4 md:pb-8"
    >
      <div className="flex min-h-11 flex-wrap items-center justify-between gap-x-4">
        <p className="flex items-center gap-1.5">
          <span className="sr-only">
            Parte {index + 1} de {SLIDES.length}
          </span>
          {SLIDES.map((slide, position) => (
            <span
              key={slide.title}
              aria-hidden="true"
              className={`h-1 rounded-full transition-[width,background-color] duration-300 ${
                position === index
                  ? "w-10 bg-surface"
                  : position < index
                    ? "w-5 bg-deep-passed"
                    : "w-5 bg-deep-track"
              }`}
            />
          ))}
        </p>
        {!isLast && (
          <Link
            href={done.href}
            className="inline-flex min-h-11 items-center px-1 font-semibold underline underline-offset-4"
          >
            Pular apresentação
          </Link>
        )}
      </div>

      <div
        key={index}
        data-direction={shown.direction}
        className="flex grow flex-col items-center justify-center gap-8 text-center data-[direction=back]:animate-from-left data-[direction=forward]:animate-from-right"
      >
        <div
          aria-hidden="true"
          className="flex w-full items-center justify-center *:w-full sm:min-h-72"
        >
          {picture}
        </div>
        <div className="flex flex-col items-center gap-3">
          <h1
            ref={heading}
            tabIndex={-1}
            className="max-w-[22ch] text-title font-semibold outline-none"
          >
            {title}
          </h1>
          <p className="max-w-[40ch] text-lg text-pretty text-deep-text">{text}</p>
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-sm flex-wrap gap-3">
        {index > 0 && (
          <button
            type="button"
            onClick={() => show(index - 1)}
            className={`${buttonClass("inverse")} grow`}
          >
            Voltar
          </button>
        )}
        {isLast ? (
          <Link href={done.href} className={`${buttonClass("accent")} grow-[2]`}>
            {done.label}
          </Link>
        ) : (
          <button
            type="button"
            onClick={() => show(index + 1)}
            className={`${buttonClass("accent")} grow-[2]`}
          >
            Continuar
          </button>
        )}
      </div>
    </section>
  );
}

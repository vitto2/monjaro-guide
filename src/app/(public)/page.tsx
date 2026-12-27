import type { ReactNode } from "react";
import { ButtonLink } from "@/components/button-link";
import { LeafletExample, RecordExample } from "@/components/examples";
import { PenPicture } from "@/components/illustrations";
import { WeekTrayExample } from "@/components/week-tray";
import { ROUTES } from "@/config/app";

const headingClass =
  "font-display text-[min(2.5rem,10vw)] leading-[1.04] font-medium tracking-[-0.04em] lg:text-5xl";

/** Text on one side and a piece of the app on the other. The picture says nothing new. */
function Piece({
  title,
  text,
  dark = false,
  children,
}: {
  title: string;
  text: string;
  dark?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      className={`grid items-center gap-x-20 gap-y-10 py-14 md:py-20 lg:grid-cols-2 ${
        dark ? "-mt-px band on-deep [--band:var(--color-deep-panel)]" : ""
      }`}
    >
      <div className={dark ? "" : "lg:order-last"}>
        <h2 className={`${headingClass} max-w-[14ch]`}>{title}</h2>
        <p
          className={`mt-5 max-w-[46ch] text-lg text-pretty ${dark ? "text-deep-text" : "text-muted"}`}
        >
          {text}
        </p>
      </div>
      <div aria-hidden="true">{children}</div>
    </section>
  );
}

export default function HomePage() {
  return (
    <div data-wide className="flex flex-col">
      <section
        data-deep
        className="relative -mt-6 grid items-center gap-x-16 gap-y-12 band pt-8 pb-14 on-deep md:-mt-8 md:pt-14 md:pb-24 lg:grid-cols-[1.15fr_1fr]"
      >
        {/* Still on purpose: a background that moves all the time can make nausea worse. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 w-screen -translate-x-1/2 animate-none! bg-[url(/relief.svg)] mask-[linear-gradient(180deg,transparent_45%,#000_75%)] bg-cover bg-center lg:mask-[linear-gradient(90deg,transparent_42%,#000_72%)]"
        />
        <div className="relative">
          <h1 className="max-w-[12ch] font-display text-[min(3rem,12.5vw)] leading-[0.98] font-medium tracking-[-0.045em] md:text-7xl">
            Sua semana começa no dia da caneta
          </h1>
          <p className="mt-6 max-w-[44ch] text-lg text-pretty text-deep-text">
            Anote as aplicações do seu tratamento com tirzepatida, em caneta ou frasco, e veja em
            que dia da semana você está.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 *:grow sm:*:grow-0">
            <ButtonLink href={ROUTES.signUp} variant="accent">
              Criar conta
            </ButtonLink>
            <ButtonLink href={ROUTES.signIn} variant="inverse">
              Entrar
            </ButtonLink>
          </div>
        </div>
        <div className="relative">
          <WeekTrayExample />
        </div>
      </section>

      <Piece
        dark
        title="Toque no local e salve."
        text="A data, a hora e a dose da receita já vêm preenchidas. Na próxima vez, o app mostra os outros locais para você alternar."
      >
        <RecordExample />
      </Piece>

      <Piece
        title="O que a bula diz, ao lado das suas datas."
        text="Prazos e intervalos, sempre com a fonte. O app não diz o que fazer: quem decide é o profissional que acompanha você."
      >
        <LeafletExample />
      </Piece>

      <section className="grid gap-x-12 gap-y-6 border-t border-border py-14 md:py-20 lg:grid-cols-[1fr_3fr]">
        <h2 className="text-section font-semibold text-muted">O que o app não faz</h2>
        <ul
          data-stagger
          className="grid gap-x-10 gap-y-3 font-display text-[min(2rem,8.5vw)] leading-[1.1] font-medium tracking-[-0.035em] text-primary md:grid-cols-3"
        >
          <li>Não sugere dose</li>
          <li>Não conta calorias</li>
          <li>Não cria metas de peso</li>
        </ul>
      </section>

      <section className="grid items-center gap-x-10 gap-y-12 band py-14 [--band:var(--color-accent)] [--focus:var(--color-deep)] md:py-20 lg:grid-cols-2">
        <div>
          <h2 className="max-w-[12ch] font-display text-[min(2.75rem,11.5vw)] leading-none font-medium tracking-[-0.045em] md:text-6xl">
            Comece no seu próximo dia da caneta.
          </h2>
          <p className="mt-5 mb-8 text-lg text-pretty">
            Registrar as aplicações e consultar a bula é gratuito.
          </p>
          <div className="flex flex-col sm:items-start">
            <ButtonLink href={ROUTES.signUp} variant="ink">
              Criar conta
            </ButtonLink>
          </div>
        </div>
        <PenPicture className="w-[128%] max-w-none [--color-accent:var(--color-primary-soft)] lg:w-[150%]" />
      </section>
    </div>
  );
}

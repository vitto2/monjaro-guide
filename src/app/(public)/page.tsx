import { BookOpen, CalendarHeart, FileText, Syringe, type LucideIcon } from "lucide-react";
import { ButtonLink } from "@/components/button-link";
import { WeekArcExample } from "@/components/week-arc";
import { ROUTES } from "@/config/app";

const FEATURES: { icon: LucideIcon; day: number; title: string; text: string; soon?: true }[] = [
  {
    icon: Syringe,
    day: 4,
    title: "Aplicações",
    text: "A data, o local e uma sugestão de rodízio para a próxima vez.",
  },
  {
    icon: BookOpen,
    day: 1,
    title: "Regras da bula",
    text: "Prazos e intervalos, sempre com a fonte ao lado.",
  },
  {
    icon: CalendarHeart,
    day: 5,
    title: "Sintomas e fome",
    text: "Como você passou a semana, contada a partir do dia da aplicação.",
    soon: true,
  },
  {
    icon: FileText,
    day: 2,
    title: "Relatório",
    text: "Um resumo do período que você escolher, pronto para imprimir.",
    soon: true,
  },
];

export default function HomePage() {
  return (
    <div data-wide className="flex flex-col gap-14">
      <section className="-mx-4 -mt-6 grid items-center gap-8 rounded-b-[2.5rem] bg-day-0 px-5 pt-6 pb-10 md:mx-0 md:mt-0 md:rounded-[2.5rem] md:p-10 lg:grid-cols-2">
        <div className="flex flex-col gap-5">
          <h1 className="max-w-[14ch] text-[2.5rem] leading-[1.05] font-extrabold sm:text-5xl lg:text-6xl">
            Sua semana começa no dia da caneta
          </h1>
          <p className="max-w-[46ch] text-lg text-pretty">
            Anote as aplicações do seu tratamento com tirzepatida, em caneta ou frasco, e veja em
            que dia da semana você está.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={ROUTES.signUp}>Criar conta</ButtonLink>
            <ButtonLink href={ROUTES.signIn} variant="secondary">
              Entrar
            </ButtonLink>
          </div>
        </div>
        <WeekArcExample />
      </section>

      <section className="flex flex-col gap-6">
        <h2 className="text-title font-extrabold">O que você vai registrar e consultar</h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          {FEATURES.map(({ icon: Icon, day, title, text, soon }) => (
            <li
              key={title}
              style={{ backgroundColor: `var(--color-day-${day})` }}
              className="flex flex-col gap-3 rounded-[2rem] p-6"
            >
              <Icon
                aria-hidden="true"
                fill="var(--color-surface)"
                strokeWidth={1.75}
                className="size-12"
              />
              <h3 className="flex flex-wrap items-center gap-3 text-section font-bold">
                {title}
                {soon && (
                  <span className="rounded-full bg-foreground px-3 py-0.5 text-sm font-semibold text-surface">
                    Em breve
                  </span>
                )}
              </h3>
              <p className="max-w-[40ch] text-pretty">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-[2rem] bg-primary p-6 text-surface md:p-10">
        <h2 className="text-title font-extrabold">O que o app não faz</h2>
        <p className="mt-3 max-w-[56ch] text-lg text-pretty">
          Não sugere dose, não conta calorias e não cria metas de peso. A dose é a da sua receita, e
          quem decide sobre ela é o profissional que acompanha você.
        </p>
      </section>
    </div>
  );
}

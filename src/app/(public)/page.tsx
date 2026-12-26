import { BookOpen, CalendarHeart, FileText, Syringe, type LucideIcon } from "lucide-react";
import { ButtonLink } from "@/components/button-link";
import { IconBadge } from "@/components/icon-badge";
import { WeekArcExample } from "@/components/week-arc";
import { ROUTES } from "@/config/app";

const FEATURES: { icon: LucideIcon; title: string; text: string; soon?: true }[] = [
  {
    icon: Syringe,
    title: "Aplicações",
    text: "A data, o local e uma sugestão de rodízio para a próxima vez.",
  },
  {
    icon: BookOpen,
    title: "Regras da bula",
    text: "Prazos e intervalos, sempre com a fonte ao lado.",
  },
  {
    icon: CalendarHeart,
    title: "Sintomas e fome",
    text: "Como você passou a semana, contada a partir do dia da aplicação.",
    soon: true,
  },
  {
    icon: FileText,
    title: "Relatório",
    text: "Um resumo do período que você escolher, pronto para imprimir.",
    soon: true,
  },
];

export default function HomePage() {
  return (
    <div data-wide className="flex flex-col gap-12">
      <section
        data-deep
        className="-mx-4 -mt-6 grid items-center gap-10 bg-deep px-4 pt-8 pb-10 text-surface md:mx-0 md:mt-0 md:rounded-xl md:p-10 lg:grid-cols-2"
      >
        <div className="flex flex-col gap-5">
          <h1 className="max-w-[16ch] text-[min(2.25rem,10.5vw)] leading-[1.12] font-semibold tracking-tight sm:text-5xl">
            Sua semana começa no dia da caneta
          </h1>
          <p className="max-w-[46ch] text-lg text-pretty text-deep-text">
            Anote as aplicações do seu tratamento com tirzepatida, em caneta ou frasco, e veja em
            que dia da semana você está.
          </p>
          <div className="mt-1 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={ROUTES.signUp} variant="accent">
              Criar conta
            </ButtonLink>
            <ButtonLink href={ROUTES.signIn} variant="inverse">
              Entrar
            </ButtonLink>
          </div>
        </div>
        <WeekArcExample />
      </section>

      <section className="flex flex-col gap-5">
        <h2 className="text-title font-semibold">O que você vai registrar e consultar</h2>
        <ul data-stagger className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {FEATURES.map(({ icon, title, text, soon }) => (
            <li key={title} className="flex flex-wrap gap-4 card p-5">
              <IconBadge icon={icon} />
              <div className="min-w-0 flex-1 basis-44">
                <h3 className="flex flex-wrap items-center gap-x-3 gap-y-1 text-lg font-semibold">
                  {title}
                  {soon && (
                    <span className="rounded-md bg-primary-soft px-2 py-0.5 text-sm font-medium text-primary">
                      Em breve
                    </span>
                  )}
                </h3>
                <p className="mt-1 text-pretty text-muted">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-l-2 border-primary pl-5">
        <h2 className="text-section font-semibold">O que o app não faz</h2>
        <p className="mt-2 max-w-[60ch] text-pretty">
          Não sugere dose, não conta calorias e não cria metas de peso. A dose é a da sua receita, e
          quem decide sobre ela é o profissional que acompanha você.
        </p>
      </section>
    </div>
  );
}

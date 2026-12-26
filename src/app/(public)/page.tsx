import { ButtonLink } from "@/components/button-link";
import { WeekStripExample } from "@/components/week-strip";
import { ROUTES } from "@/config/app";

const FEATURES = [
  ["Aplicações", "A data, o local e uma sugestão de rodízio para a próxima vez."],
  ["Sintomas e fome", "Como você passou a semana, contada a partir do dia da aplicação."],
  ["Regras da bula", "Prazos e intervalos, sempre com a fonte ao lado."],
  ["Relatório", "Um resumo do período que você escolher, pronto para imprimir."],
] as const;

export default function HomePage() {
  return (
    <div className="flex flex-col gap-12">
      <section className="flex flex-col gap-6">
        <h1 className="text-title font-bold sm:text-4xl">Sua semana começa no dia da caneta</h1>
        <p className="max-w-[60ch] text-pretty">
          Anote a aplicação, os sintomas e a rotina do seu tratamento com tirzepatida, em caneta ou
          frasco. Na consulta, leve tudo em um resumo.
        </p>
        <WeekStripExample />
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={ROUTES.signUp}>Criar conta</ButtonLink>
          <ButtonLink href={ROUTES.signIn} variant="secondary">
            Entrar
          </ButtonLink>
        </div>
        <p className="text-sm text-muted">
          O app está em construção. Já dá para registrar o tratamento e as aplicações; sintomas,
          fome e relatório chegam nas próximas versões.
        </p>
      </section>

      <section>
        <h2 className="text-section font-bold">O que você vai registrar e consultar</h2>
        <dl className="mt-2 divide-y divide-border">
          {FEATURES.map(([term, description]) => (
            <div key={term} className="py-4 sm:grid sm:grid-cols-[11rem_1fr] sm:gap-4">
              <dt className="font-semibold">{term}</dt>
              <dd className="text-pretty text-muted">{description}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section>
        <h2 className="text-section font-bold">O que o app não faz</h2>
        <p className="mt-2 max-w-[60ch] text-pretty">
          Não sugere dose, não conta calorias e não cria metas de peso. A dose é a da sua receita, e
          quem decide sobre ela é o profissional que acompanha você.
        </p>
      </section>
    </div>
  );
}

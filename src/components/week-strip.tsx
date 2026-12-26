const EXAMPLE_WEEK = [
  { short: "qui", long: "quinta-feira" },
  { short: "sex", long: "sexta-feira" },
  { short: "sáb", long: "sábado" },
  { short: "dom", long: "domingo" },
  { short: "seg", long: "segunda-feira" },
  { short: "ter", long: "terça-feira" },
  { short: "qua", long: "quarta-feira" },
] as const;

/**
 * Signature element: seven days that start on the injection day, not on Monday.
 * This version is a fixed example for the home page; Phase 3 feeds it real records.
 */
export function WeekStripExample() {
  return (
    <figure>
      <ol className="grid grid-cols-7 gap-1 sm:gap-2">
        {EXAMPLE_WEEK.map(({ short, long }, index) => {
          const isInjectionDay = index === 0;
          return (
            <li
              key={short}
              className={`flex h-20 flex-col justify-between rounded-lg px-1.5 py-2 sm:h-24 sm:px-3 ${
                isInjectionDay ? "bg-marker" : "bg-surface"
              }`}
            >
              <span aria-hidden="true" className="text-sm font-semibold">
                {short}
              </span>
              <span
                aria-hidden="true"
                className={`text-section font-bold ${isInjectionDay ? "" : "text-muted"}`}
              >
                {index + 1}
              </span>
              <span className="sr-only">
                Dia {index + 1}, {long}
                {isInjectionDay ? ", dia da caneta" : ""}
              </span>
            </li>
          );
        })}
      </ol>
      <figcaption className="mt-3 text-sm text-muted">
        Exemplo de quem aplica às quintas: o dia 1 é o dia da caneta, em amarelo.
      </figcaption>
    </figure>
  );
}

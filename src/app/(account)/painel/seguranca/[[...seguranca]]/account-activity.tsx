import { ACTIVITY_LABELS } from "@/lib/activity";
import { formatDateTime } from "@/lib/dates";
import { withCurrentUser } from "@/server/auth/current-user";
import { listActivity } from "@/server/records/activity";

/** Open without the health data consent: it says nothing about health. */
export async function AccountActivity() {
  const activity = await withCurrentUser(listActivity);
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-section font-semibold">Atividade da conta</h2>
      <p className="max-w-[60ch] text-pretty">
        {activity.length > 0
          ? "O que aconteceu com os seus dados nos últimos 6 meses. Não reconhece algo? Encerre os aparelhos que não são seus, em Segurança, no quadro acima, e troque a senha, se tiver uma."
          : "Nada por aqui ainda. Quando alguém baixar ou excluir dados desta conta, ou quando o app barrar uma tentativa, a data e a hora aparecem aqui por 6 meses."}
      </p>
      {activity.length > 0 && (
        <ul data-stagger className="divide-y divide-border card">
          {activity.map(({ event, last, times }) => (
            <li key={event + last.toISOString()} className="px-4 py-3">
              <p className="font-semibold text-pretty">{ACTIVITY_LABELS[event]}</p>
              <p className="text-muted first-letter:uppercase">{formatDateTime(last)}</p>
              {times > 1 && <p className="text-muted">Mais de uma vez neste dia.</p>}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

# Modelo de dados

PostgreSQL no Neon, com Drizzle. Nomes em inglês. **[S]** marca dado pessoal sensível (saúde).

```text
users 1─1 user_preferences
      1─N consents
      1─N ed_screenings
      1─N treatments 1─N treatment_doses
                     1─N injections
      1─N symptom_entries
      1─N daily_checkins
      1─N protein_entries
      1─N account_activity
```

## Entidades

Todas têm `id` (uuid) e `created_at`, salvo indicação.

| Tabela | Campos | Observações |
|---|---|---|
| `users` | `clerk_user_id` (único), `adult_confirmed_at` | Sem nome nem e-mail: ficam no Clerk |
| `user_preferences` | `user_id` (chave), `ed_mode` **[S]**, `updated_at` | Uma linha por pessoa |
| `consents` | `purpose`, `text_version`, `granted_at`, `revoked_at` | Só acrescenta; revogar preenche `revoked_at` |
| `ed_screenings` | `instrument`, `instrument_version`, `outcome` **[S]**, `answered_at` | `outcome`: `negative`, `positive`, `declined`. Sem respostas individuais |
| `treatments` | `medication` **[S]**, `presentation` **[S]**, `started_on` **[S]**, `ended_on` **[S]** | Medicação: só `tirzepatide`. Apresentação: `pen` ou `vial` |
| `treatment_doses` | `treatment_id`, `dose_mg` **[S]**, `started_on` **[S]** | Histórico da dose informada a partir da receita |
| `injections` | `treatment_id`, `injected_at` **[S]**, `dose_mg` **[S]**, `site` **[S]**, `notes` **[S]** | Local: `abdomen`, `thigh`, `arm` |
| `symptom_entries` | `symptom` **[S]**, `intensity` **[S]**, `occurred_at` **[S]**, `triage_outcome` **[S]**, `triage_rules_version` | Intensidade: `mild`, `moderate`, `severe` |
| `daily_checkins` | `local_date`, `hunger` **[S]**, `craving` **[S]** | 0 a 10; uma linha por pessoa e dia |
| `protein_entries` | `local_date`, `grams` **[S]** | Sem calorias e sem meta |
| `account_activity` | `event` | Só acrescenta: o app não altera nem apaga linhas recentes. Eventos: `data_exported`, `health_records_erased`, `recent_sign_in_required`, `unknown_record_refused`, `hourly_limit_reached` |

`triage_outcome` e `triage_rules_version` não são usados: a triagem saiu do escopo em 27/12/2026. Saem do banco em uma migration da Fase 3, com aprovação do usuário.

Em `account_activity`, cerca de 20 linhas por hora do mesmo evento, para que um ataque não encha o banco. A função `forget_old_activity()` apaga o que passou de 6 meses.

`treatment_doses` existe porque a regra da bula conta semanas **na dose atual**. Guardar só a última dose apagaria a data em que ela começou.

## Regras

1. **Dono em toda linha.** Toda tabela filha tem `user_id` obrigatório, com exclusão em cascata a partir de `users`.
2. **Sem cruzar pessoas.** `injections` e `treatment_doses` apontam para o par (`treatment_id`, `user_id`). O próprio banco recusa ligar o registro de uma pessoa ao tratamento de outra.
3. **Uma porta de acesso.** Só `src/server/` fala com o banco. O usuário vem da sessão, nunca de um parâmetro do cliente.
4. **Isolamento por linha.** O papel `app_user` só enxerga as linhas da pessoa da sessão. No histórico de consentimentos, ele acrescenta e revoga, mas não reescreve nem apaga.
5. **Sem duplicatas.** O banco aceita um consentimento ativo, um tratamento em curso, uma dose por data de início e uma aplicação por minuto.
6. **Limites no banco.** Além do Zod, restrições garantem escalas de 0 a 10, doses positivas e datas coerentes. O banco não valida se a dose é adequada: isso seria uma decisão clínica.
7. **Texto livre é o campo mais arriscado.** `notes` tem limite de 500 caracteres e nunca aparece em log.

## Datas e fuso

- Instantes (`injected_at`, `occurred_at`) usam `timestamptz`.
- Dias do calendário (`local_date`, `started_on`) usam `date`, calculado em America/Sao_Paulo.
- Prazos da bula em horas (72 h e 96 h) são comparados em horas, com testes nos limites exatos.

## Fora do banco

- **Conteúdo clínico:** arquivos versionados no repositório.
- **Peso:** não é coletado no MVP.
- **Lote, validade e lembretes:** Fase 4.

## Exportação e exclusão

Exportar é ler todas as tabelas com `user_id` da sessão. Excluir é apagar a linha em `users` (a cascata remove o resto) e depois a conta no Clerk. Um teste automatizado confere a cascata e falha se surgir uma tabela sem ligação com `users`.

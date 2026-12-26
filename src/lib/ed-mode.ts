/**
 * "Modo ED" hides the numbers that can feed an eating disorder.
 * Every screen and the printed report must ask this function before showing them.
 * Weight and streaks do not exist in the MVP; the rule is here so they can never
 * be added without respecting it.
 */
export type SensitiveMetric = "weight" | "proteinAmount" | "dayStreak";

const HIDDEN_IN_ED_MODE: ReadonlySet<SensitiveMetric> = new Set([
  "weight",
  "proteinAmount",
  "dayStreak",
]);

export function canShowMetric(metric: SensitiveMetric, edModeEnabled: boolean): boolean {
  return !(edModeEnabled && HIDDEN_IN_ED_MODE.has(metric));
}

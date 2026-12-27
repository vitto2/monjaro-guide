/** How each event reads for the person, on the screen and in the file they download. */
export const ACTIVITY_LABELS = {
  data_exported: "Cópia dos seus dados baixada",
  health_records_erased: "Registros de saúde excluídos",
  recent_sign_in_required: "Pedido de novo login, antes de baixar ou excluir dados",
  unknown_record_refused: "Tentativa de abrir um registro que não existe nesta conta",
  hourly_limit_reached: "Muitos registros em pouco tempo: novos registros pausados",
} as const;

export type AccountEvent = keyof typeof ACTIVITY_LABELS;

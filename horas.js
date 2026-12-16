// Regla de negocio de Pomelo: porcentaje del presupuesto de horas que ya se usó.
// Se separa de la interfaz para poder probarla de forma automática en el CI.
export function percentUsed(minutes, budgetHours) {
  if (!(budgetHours > 0)) return 0
  return Math.round(100 * minutes / (60 * budgetHours))
}

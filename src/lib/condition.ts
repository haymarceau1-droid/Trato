/** Palabra que acompaña a una calificación de estado (0–100) indicada por el vendedor. */
export function conditionLabel(n: number): string {
  if (n >= 90) return "Excelente";
  if (n >= 75) return "Muy bueno";
  if (n >= 50) return "Bueno";
  if (n >= 25) return "Regular";
  return "Necesita trabajo";
}

/** Color de la barra: verde si está bien, ámbar si pide atención, rojo si necesita trabajo. */
export function conditionTone(n: number): "good" | "fair" | "poor" {
  if (n >= 75) return "good";
  if (n >= 40) return "fair";
  return "poor";
}

/** Fracción (0–1) del recorrido de scroll de la página. */
export function fraccionDeScroll(scrollY: number, altoDocumento: number, altoVentana: number): number {
  const recorrido = altoDocumento - altoVentana;
  if (!(recorrido > 0)) return 0;
  const f = scrollY / recorrido;
  if (!Number.isFinite(f)) return 0;
  return Math.min(1, Math.max(0, f));
}

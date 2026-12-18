export function nivelResultado(aciertos: number, total: number): 0 | 1 | 2 {
  if (total <= 0) return 0;
  if (aciertos >= total) return 2;
  return aciertos / total < 0.5 ? 0 : 1;
}

export interface TiempoJuntos {
  anios: number;
  meses: number;
  dias: number;
}

const DIA_MS = 86_400_000;

function diasEnMes(anio: number, mes: number): number {
  return new Date(Date.UTC(anio, mes + 1, 0)).getUTCDate();
}

/** Inicio + `m` meses, con el día recortado al último del mes. Devuelve días UTC absolutos. */
function sumarMeses(anio: number, mes: number, dia: number, m: number): number {
  const total = anio * 12 + mes + m;
  const a = Math.floor(total / 12);
  const mm = total - a * 12;
  return Date.UTC(a, mm, Math.min(dia, diasEnMes(a, mm)));
}

export function tiempoJuntos(inicio: string, ahora: Date): TiempoJuntos | null {
  const partes = /^(\d{4})-(\d{2})-(\d{2})$/.exec(inicio);
  if (!partes) return null;
  const anio = Number(partes[1]);
  const mes = Number(partes[2]) - 1;
  const dia = Number(partes[3]);
  if (mes < 0 || mes > 11 || dia < 1 || dia > diasEnMes(anio, mes)) return null;

  const hoy = Date.UTC(ahora.getFullYear(), ahora.getMonth(), ahora.getDate());
  if (Date.UTC(anio, mes, dia) > hoy) return null;

  let meses = (ahora.getFullYear() - anio) * 12 + (ahora.getMonth() - mes);
  if (sumarMeses(anio, mes, dia, meses) > hoy) meses -= 1;
  const dias = Math.round((hoy - sumarMeses(anio, mes, dia, meses)) / DIA_MS);
  return { anios: Math.floor(meses / 12), meses: meses % 12, dias };
}

import type { Momento, Etiqueta } from '../content/tipos';

// Una fecha parcial es prefijo de las más precisas, así que la comparación
// de cadenas la sitúa antes que ellas.
export function ordenarMomentos(m: Momento[]): Momento[] {
  return [...m].sort((a, b) => (a.fecha < b.fecha ? -1 : a.fecha > b.fecha ? 1 : 0));
}

export function momentosConEtiqueta(m: Momento[], e: Etiqueta): Momento[] {
  return m.filter(x => x.etiquetas.includes(e));
}

export function momentosDeViaje(m: Momento[], viaje: string): Momento[] {
  return m.filter(x => x.viaje === viaje);
}

/** Lienzo del mapa de Vietnam (unidades del `viewBox`). */
export const MAPA = { ancho: 300, alto: 560 } as const;

export interface Punto {
  x: number;
  y: number;
}

// Encuadre: de 102° E a 110° E y de 23.6° N a 8.2° N. Equirectangular con el
// coseno de la latitud media (~16° N) para que el país no salga ensanchado.
const LON_OESTE = 102;
const LAT_NORTE = 23.6;
const ESCALA = 34; // unidades por grado de latitud
const COS_LAT = Math.cos((16 * Math.PI) / 180);
const MARGEN_X = 12;
const MARGEN_Y = 14;

const redondear = (n: number) => Math.round(n * 10) / 10;

/** Lleva una latitud/longitud al lienzo del mapa: norte arriba, este a la derecha. */
export function proyectar(lat: number, lon: number): Punto {
  return {
    x: redondear(MARGEN_X + (lon - LON_OESTE) * COS_LAT * ESCALA),
    y: redondear(MARGEN_Y + (LAT_NORTE - lat) * ESCALA),
  };
}

/**
 * Silueta simplificada de Vietnam dibujada a mano, en [lat, lon]: frontera norte
 * de oeste a este, costa hacia el sur hasta Cà Mau, y frontera con Camboya y
 * Laos de vuelta al norte. Pocos puntos a propósito: es un dibujo, no un atlas.
 */
export const SILUETA_VIETNAM: readonly [number, number][] = [
  [22.4, 102.15], [22.75, 102.5], [22.45, 103.05], [22.8, 103.6], [22.55, 104.15],
  [23.15, 104.8], [23.38, 105.32], [22.95, 106.0], [22.8, 106.7], [22.05, 106.7],
  [21.6, 107.4], [21.5, 108.0],
  [21.2, 107.5], [20.9, 107.1], [20.6, 106.8], [20.2, 106.5], [19.8, 105.9],
  [19.0, 105.7], [18.4, 106.1], [17.8, 106.5], [17.0, 107.1], [16.4, 107.8],
  [16.05, 108.25], [15.4, 108.8], [14.5, 109.05], [13.4, 109.3], [12.6, 109.42],
  [11.8, 109.2], [11.3, 108.8], [10.9, 108.25], [10.55, 107.5], [10.35, 107.05],
  [9.8, 106.6], [9.3, 106.2], [8.75, 105.2], [8.6, 104.78], [9.2, 104.82], [9.8, 104.85], [10.4, 104.5],
  [10.9, 105.2], [11.0, 105.9], [11.6, 106.4], [12.2, 107.0], [12.7, 107.5],
  [14.0, 107.4], [14.6, 107.6], [15.3, 107.5], [16.2, 106.9], [16.8, 106.6],
  [17.4, 105.9], [18.0, 105.6], [18.5, 105.1], [19.0, 104.3], [19.4, 104.0],
  [19.7, 104.6], [20.4, 104.4], [20.8, 104.0], [20.9, 103.4], [21.5, 102.9], [22.0, 102.6],
];

/** Phú Quốc, la isla del sur, en [lat, lon]. */
export const ISLA_PHU_QUOC: readonly [number, number][] = [
  [10.45, 103.96], [10.38, 104.08], [10.15, 104.06], [10.0, 103.98], [10.2, 103.86],
];

/** `21.03° N · 105.85° E`: dos decimales y hemisferio en español (O para el oeste). */
export function coordenadas(lat: number, lon: number): string {
  const ns = lat < 0 ? 'S' : 'N';
  const eo = lon < 0 ? 'O' : 'E';
  return `${Math.abs(lat).toFixed(2)}° ${ns} · ${Math.abs(lon).toFixed(2)}° ${eo}`;
}

/**
 * Curva suave (Catmull-Rom pasada a Bézier cúbicas) que pasa por cada punto,
 * como un trazo hecho a pulso. `cerrada` une el último punto con el primero.
 */
export function trazo(puntos: Punto[], cerrada: boolean, tension = 0.5): string {
  const n = puntos.length;
  if (n === 0) return '';
  const p = (i: number): Punto =>
    cerrada ? puntos[(i + n) % n] : puntos[Math.min(Math.max(i, 0), n - 1)];
  const r = (v: number) => redondear(v);

  let d = `M${r(puntos[0].x)} ${r(puntos[0].y)}`;
  const tramos = cerrada ? n : n - 1;
  const k = tension / 3;
  for (let i = 0; i < tramos; i++) {
    const p0 = p(i - 1);
    const p1 = p(i);
    const p2 = p(i + 1);
    const p3 = p(i + 2);
    const c1x = p1.x + (p2.x - p0.x) * k;
    const c1y = p1.y + (p2.y - p0.y) * k;
    const c2x = p2.x - (p3.x - p1.x) * k;
    const c2y = p2.y - (p3.y - p1.y) * k;
    d += ` C${r(c1x)} ${r(c1y)} ${r(c2x)} ${r(c2y)} ${r(p2.x)} ${r(p2.y)}`;
  }
  return cerrada ? `${d} Z` : d;
}

/**
 * Un tramo de ruta entre dos puntos, curvado hacia un lado como un trazo a mano
 * (`curva` es la desviación relativa a la longitud del tramo; negativa, al otro lado).
 */
export function tramo(a: Punto, b: Punto, curva = 0.18): string {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  // Perpendicular al tramo, escalada por su longitud.
  const cx = mx - dy * curva;
  const cy = my + dx * curva;
  return `M${redondear(a.x)} ${redondear(a.y)} Q${redondear(cx)} ${redondear(cy)} ${redondear(b.x)} ${redondear(b.y)}`;
}

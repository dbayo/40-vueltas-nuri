import type { Foto, Texto } from './tipos';

/** Un viaje del capítulo 06. El destacado (Vietnam) se amplía en `ViajeVietnam.astro`. */
export interface Viaje {
  /** Ancla del enlace desde el pasaporte (`#viaje-<id>`) y clave de `momentosDeViaje`. */
  id: string;
  nombre: string;
  fechas: Texto;
  portada: Foto;
  fotos: Foto[];
  destacado?: boolean;
  /** Paradas en orden, con sus coordenadas reales (para el mapa y el diario). */
  ruta?: Parada[];
  /** Dónde nos alojamos, aparte: no se asignan a ninguna parada. */
  alojamientos?: string[];
}

/** Una parada de la ruta. `fotos` es lo que se ve en su entrada del diario. */
export interface Parada {
  id: string;
  nombre: string;
  lat: number;
  lon: number;
  fotos?: Foto[];
}

export interface Viajes {
  titulo: string;
  viajes: Viaje[];
}

/**
 * Año en que empezó el viaje, solo si sus fechas son reales y tienen la forma
 * `DD.MM.AAAA — DD.MM.AAAA`, una sola `DD.MM.AAAA` o `Mes de AAAA`
 * (cuando David solo recuerda el mes). Si no, `undefined`.
 */
export function anioDelViaje(v: Viaje): string | undefined {
  if (v.fechas.provisional) return undefined;
  const f = v.fechas.valor.trim();
  const m =
    /^\d{2}\.\d{2}\.(\d{4})(?:\s+—\s+\d{2}\.\d{2}\.\d{4})?$/.exec(f) ??
    /^\p{L}+ de (\d{4})$/u.exec(f);
  return m?.[1];
}

const foto = (alt: string): Foto => ({ src: null, alt, provisional: true });

const viaje = (id: string, nombre: string): Viaje => ({
  id,
  nombre,
  fechas: { valor: 'Fechas por añadir', provisional: true },
  portada: foto(`${nombre}: foto de portada`),
  fotos: [1, 2, 3].map((n) => foto(`${nombre}: momento ${n}`)),
});

/** Sin `fotos`, la parada lleva dos huecos provisionales. */
const parada = (id: string, nombre: string, lat: number, lon: number, fotos?: Foto[]): Parada => ({
  id,
  nombre,
  lat,
  lon,
  fotos: fotos ?? [foto(`${nombre}: foto`), foto(`${nombre}: foto`)],
});

export const c06: Viajes = {
  titulo: 'Nuestros viajes',
  viajes: [
    { ...viaje('viaje-1', 'Primer viaje juntos'), fechas: { valor: 'Mes de 2019', provisional: true } },
    { ...viaje('viaje-2', 'El viaje de nuestra vida'), fechas: { valor: 'Mes de 2022', provisional: true } },
    { ...viaje('viaje-3', 'Una escapada especial'), fechas: { valor: 'Mes de 2025', provisional: true } },
  ],
};

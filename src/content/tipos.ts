import type { ImageMetadata } from 'astro';

export type FechaParcial = string; // "2019" | "2019-08" | "2019-08-23"
export type Etiqueta =
  | 'viaje' | 'amigas' | 'familia' | 'lolete'
  | 'cotidiano' | 'ritual' | 'celebracion' | 'infancia';

export interface Texto { valor: string; provisional?: boolean }
/** Una Foto con `src: null` es siempre provisional. */
/** `encuadre`: `object-position` del recorte (p. ej. `'35% 50%'`) cuando el centro corta a alguien. */
export interface Foto { src: ImageMetadata | null; alt: string; pie?: string; provisional?: boolean; encuadre?: string }
export interface Momento {
  id: string;
  fecha: FechaParcial;
  /** Texto libre que se muestra en lugar de la fecha (p. ej. «Un día de verano de 2021»). */
  cuando?: string;
  titulo: Texto;
  historia: Texto;
  fotos: Foto[];
  etiquetas: Etiqueta[];
  viaje?: string;
}
export interface Capitulo { id: string; numero: string; titulo: string; activado: boolean }
export interface Sitio { capitulos: Capitulo[] }

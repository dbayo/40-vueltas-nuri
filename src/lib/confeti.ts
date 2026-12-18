/** Confeti discreto del capítulo 12: un instante, pocas piezas finas. */
export const DURACION_CONFETI = 1500;

export interface Particula {
  /** Posición horizontal inicial, en px. */
  x: number;
  /** Altura de salida, en px (por encima del borde: ≤ 0). */
  y: number;
  /** Fracción del alto que recorre al caer (≤ 0,95). */
  caida: number;
  /** Vaivén lateral, en px, y su número de vueltas durante la caída. */
  vaiven: number;
  vueltas: number;
  fase: number;
  /** Giro total, en radianes. */
  giro: number;
  ancho: number;
  largo: number;
  color: string;
}

export interface Pose { x: number; y: number; angulo: number; opacidad: number }

export function crearParticulas(
  n: number,
  ancho: number,
  colores: string[],
  aleatorio: () => number = Math.random,
): Particula[] {
  return Array.from({ length: n }, () => ({
    x: aleatorio() * ancho,
    y: -aleatorio() * 40,
    caida: 0.55 + aleatorio() * 0.4,
    vaiven: 6 + aleatorio() * 14,
    vueltas: 0.6 + aleatorio() * 1.2,
    fase: aleatorio() * Math.PI * 2,
    giro: (aleatorio() - 0.5) * Math.PI * 4,
    ancho: 1.5 + aleatorio() * 1.2,
    largo: 6 + aleatorio() * 5,
    color: colores[Math.floor(aleatorio() * colores.length) % colores.length],
  }));
}

/** Dónde está una partícula `t` ms después de empezar, en un lienzo de alto `alto`. */
export function posicion(p: Particula, t: number, alto: number): Pose {
  const f = Math.min(1, Math.max(0, t / DURACION_CONFETI));
  // Cae acelerando un poco, como papel que coge peso.
  const recorrido = f * (0.6 + 0.4 * f);
  const desvanecer = f < 0.65 ? 1 : 1 - (f - 0.65) / 0.35;
  return {
    x: p.x + Math.sin(p.fase + f * p.vueltas * Math.PI * 2) * p.vaiven,
    y: p.y + recorrido * p.caida * alto,
    angulo: p.fase + f * p.giro,
    opacidad: Math.max(0, desvanecer),
  };
}

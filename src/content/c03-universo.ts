import type { Foto, Texto } from './tipos';

export interface Universo { titulo: string; fotos: Foto[]; temas: string[]; manual: Texto[] }

const f = (alt: string): Foto => ({ src: null, alt, provisional: true });

export const c03: Universo = {
  titulo: 'El universo de Nuri',
  fotos: [
    f('Nuri haciendo lo que más le gusta'),
    f('Su rincón favorito'),
    f('Nuri en su salsa'),
    f('Un momento de relax'),
    f('Con sus cosas'),
    f('Un detalle muy suyo'),
  ],
  temas: ['Lo que le gusta', 'Su plan perfecto', 'Su comida favorita', 'Su música', 'Sus manías', 'Su gente'],
  manual: [
    { valor: 'Modo de uso: aquí va una manía o una forma de ser de Nuri, contada con cariño y con humor.', provisional: true },
    { valor: 'Si se le acaba la batería: aquí, lo que siempre la arregla.', provisional: true },
    { valor: 'Puesta en marcha: aquí, cómo empieza ella el día.', provisional: true },
  ],
};

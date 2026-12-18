import type { Foto } from './tipos';

export interface Continuara { foto: Foto; texto: string }

export const c13: Continuara = {
  foto: { src: null, alt: 'Una foto de los dos para cerrar', provisional: true },
  texto: '40 vueltas al sol. Y todavía queda lo mejor',
};

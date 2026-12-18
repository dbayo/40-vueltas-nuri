import type { Foto, Texto } from './tipos';

export interface Vueltas { foto: Foto; cifra: string; subtitulo: string; texto: Texto }

export const c01: Vueltas = {
  foto: { src: null, alt: 'Aquí, la mejor foto de Nuri (vertical)', provisional: true },
  cifra: '40',
  subtitulo: 'vueltas al sol',
  texto: {
    valor:
      'Hoy no celebramos solamente el día en que naciste. Celebramos todo lo que has vivido, todo lo que eres y todo lo bonito que todavía está por llegar.',
  },
};

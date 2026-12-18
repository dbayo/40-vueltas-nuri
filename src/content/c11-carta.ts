import type { Texto } from './tipos';

export interface Carta { titulo: string; carta: Texto; firma: string; audio?: string }

export const c11: Carta = {
  titulo: 'Una carta para ti',
  carta: {
    valor: [
      'Nuri:',
      'Hoy cumples 40 años y aquí va la carta de Héctor, con sus palabras. Puede ser tan larga como quiera: los párrafos se respetan tal cual los escriba.',
      'Cómo empezó todo, lo que habéis vivido juntos, lo que más admira de ti y todo lo que os queda por vivir.',
      '¡Feliz cumpleaños!',
    ].join('\n\n'),
    provisional: true,
  },
  firma: 'Héctor',
};

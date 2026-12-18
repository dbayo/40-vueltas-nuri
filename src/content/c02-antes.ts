import type { Foto, Texto } from './tipos';

export interface Antes { titulo: string; entradilla: Texto; polaroids: Foto[] }

const f = (alt: string): Foto => ({ src: null, alt, provisional: true });

export const c02: Antes = {
  titulo: 'Antes de que nuestros caminos se cruzaran',
  entradilla: {
    valor: 'Aquí va de dónde viene Nuri, en una o dos frases con gracia: dónde nació, dónde creció y qué la hizo ser como es.',
    provisional: true,
  },
  polaroids: [
    f('Nuri de bebé'),
    f('Nuri de niña'),
    f('Con su familia'),
    f('Nuri adolescente'),
    f('Con sus amigas de siempre'),
    f('Un viaje o un momento de antes de conoceros'),
  ],
};

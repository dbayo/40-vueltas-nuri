import type { Momento } from './tipos';

const m = (id: string, cuando: string, titulo: string, historia: string): Momento => ({
  id,
  fecha: '',
  cuando,
  titulo: { valor: titulo, provisional: true },
  historia: { valor: historia, provisional: true },
  fotos: [{ src: null, alt: `${titulo}: foto`, provisional: true }],
  etiquetas: [],
});

// Ejemplos: Héctor cuenta los suyos.
export const momentos: Momento[] = [
  m('conocernos', 'El día en que todo empezó', 'Cómo nos conocimos', 'Aquí Héctor cuenta cómo se conocieron: dónde, cuándo y qué pasó aquel día.'),
  m('primera-cita', 'Unos días después', 'Nuestra primera cita', 'El sitio, los nervios y la anécdota que todavía os hace reír.'),
  m('primera-foto', 'Al poco tiempo', 'Nuestra primera foto juntos', 'Qué recuerdas de ese momento.'),
  m('primera-escapada', 'Nuestro primer viaje', 'La primera escapada', 'A dónde fuisteis y qué es lo que más recordáis.'),
  m('casa', 'Un día importante', 'Nuestra casa', 'Cuándo empezasteis a vivir juntos, o cualquier otro gran paso.'),
];

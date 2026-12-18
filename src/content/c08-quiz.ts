import type { Texto } from './tipos';

export interface Pregunta { pregunta: Texto; opciones: string[]; correcta: number; comentario: Texto }
export interface Quiz { titulo: string; preguntas: Pregunta[]; resultados: [Texto, Texto, Texto]; sorpresa: Texto }

const t = (valor: string): Texto => ({ valor });

// Preguntas de ejemplo: Héctor pone las vuestras, con sus respuestas.
export const c08: Quiz = {
  titulo: '¿Cuánto sabes de nuestra historia?',
  preguntas: [
    {
      pregunta: t('¿Dónde fue nuestra primera cita?'),
      opciones: ['En un bar del centro', 'En la playa', 'En un concierto'],
      correcta: 0,
      comentario: t('Aquí, el recuerdo que hay detrás de la respuesta.'),
    },
    {
      pregunta: t('¿Cuál fue nuestro primer viaje juntos?'),
      opciones: ['París', 'Lisboa', 'Roma'],
      correcta: 1,
      comentario: t('Aquí, una frase sobre ese viaje.'),
    },
    {
      pregunta: t('¿Qué plato pedimos siempre en nuestro restaurante favorito?'),
      opciones: ['Pizza', 'Ramen', 'Tacos'],
      correcta: 2,
      comentario: t('Aquí, por qué ese sitio es vuestro.'),
    },
  ],
  resultados: [
    t('Vale, la memoria no es lo tuyo… ¡pero menos mal que yo me acuerdo por los dos!'),
    t('¡Casi perfecto! Se nota que estabas ahí… casi siempre.'),
    t('¡Pleno! Lo sabes todo de nosotros. Normal: es nuestra historia.'),
  ],
  sorpresa: t('Has ganado un premio… sigue leyendo.'),
};

import type { Texto } from './tipos';

export interface Razones { titulo: string; razones: Texto[] }

// Las cinco primeras son ejemplos; las 40 las escribe Héctor.
const borrador = [
  'Porque contigo cualquier plan se convierte en el mejor plan.',
  'Por tu risa, que se contagia sin remedio.',
  'Porque aquella primera cita lo cambió todo.',
  'Por cómo cuidas de la gente que quieres.',
  'Porque los días normales contigo son los mejores.',
  'Razón 6: aquí va una frase de Héctor.',
  'Razón 7: aquí va una frase de Héctor.',
  'Razón 8: aquí va una frase de Héctor.',
  'Razón 9: aquí va una frase de Héctor.',
  'Razón 10: aquí va una frase de Héctor.',
  'Razón 11: aquí va una frase de Héctor.',
  'Razón 12: aquí va una frase de Héctor.',
  'Razón 13: aquí va una frase de Héctor.',
  'Razón 14: aquí va una frase de Héctor.',
  'Razón 15: aquí va una frase de Héctor.',
  'Razón 16: aquí va una frase de Héctor.',
  'Razón 17: aquí va una frase de Héctor.',
  'Razón 18: aquí va una frase de Héctor.',
  'Razón 19: aquí va una frase de Héctor.',
  'Razón 20: aquí va una frase de Héctor.',
  'Razón 21: aquí va una frase de Héctor.',
  'Razón 22: aquí va una frase de Héctor.',
  'Razón 23: aquí va una frase de Héctor.',
  'Razón 24: aquí va una frase de Héctor.',
  'Razón 25: aquí va una frase de Héctor.',
  'Razón 26: aquí va una frase de Héctor.',
  'Razón 27: aquí va una frase de Héctor.',
  'Razón 28: aquí va una frase de Héctor.',
  'Razón 29: aquí va una frase de Héctor.',
  'Razón 30: aquí va una frase de Héctor.',
  'Razón 31: aquí va una frase de Héctor.',
  'Razón 32: aquí va una frase de Héctor.',
  'Razón 33: aquí va una frase de Héctor.',
  'Razón 34: aquí va una frase de Héctor.',
  'Razón 35: aquí va una frase de Héctor.',
  'Razón 36: aquí va una frase de Héctor.',
  'Razón 37: aquí va una frase de Héctor.',
  'Razón 38: aquí va una frase de Héctor.',
  'Razón 39: aquí va una frase de Héctor.',
  'Razón 40: aquí va una frase de Héctor.',
];

export const c09: Razones = {
  titulo: '40 razones',
  razones: borrador.map((valor, i) => ({ valor, provisional: i >= 5 })),
};

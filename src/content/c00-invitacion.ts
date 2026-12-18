export interface Invitacion {
  saludo: readonly string[];
  fecha: string;
  versos: readonly string[];
  boton: string;
}

export const c00: Invitacion = {
  saludo: ['¡Muchísimas felicidades,', 'Nuri!'],
  // Fecha de ejemplo: falta la real.
  fecha: '01.01.2027',
  versos: ['Una fecha.', 'Una persona.', 'Una historia que merece ser contada.'],
  boton: 'Esto es para ti, Nuri',
};

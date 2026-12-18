import type { Foto } from './tipos';

export interface Regalo { nombre: string; descripcion: string; foto: Foto; enlace?: string; qr?: Foto }
export interface CapituloRegalo { titulo: string; mensaje: string; regalo: Regalo | null }

export const c12: CapituloRegalo = {
  titulo: 'Tu regalo',
  mensaje: 'Cuarenta años bien merecen una sorpresa a la altura',
  regalo: {
    nombre: 'Aquí, el nombre del regalo',
    descripcion: 'Una descripción corta: qué es y, si quieres, cuándo o dónde. Puede llevar un enlace a la reserva o un código QR.',
    foto: { src: null, alt: 'Una foto que represente el regalo', provisional: true },
  },
};

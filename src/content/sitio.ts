import type { Sitio } from './tipos';

// Muestra para Héctor: los capítulos de la web de Yess que valen para cualquier pareja.
const lista: [id: string, titulo: string][] = [
  ['c00', 'Una invitación'],
  ['c01', '40 vueltas al sol'],
  ['c02', 'Antes de que nuestros caminos se cruzaran'],
  ['c03', 'El universo de Nuri'],
  ['c04', 'Y entonces llegamos nosotros'],
  ['c06', 'Nuestros viajes'],
  ['c07', 'La banda sonora de nuestra historia'],
  ['c08', '¿Cuánto sabes de nuestra historia?'],
  ['c09', '40 razones'],
  ['c11', 'Una carta para ti'],
  ['c12', 'Tu regalo'],
  ['c13', 'Continuará…'],
  ['pedido', 'Lo que necesito, Héctor'],
];

let siguiente = 0;
export const sitio: Sitio = {
  capitulos: lista.map(([id, titulo]) => ({
    id,
    numero: String(siguiente++).padStart(2, '0'),
    titulo,
    activado: true,
  })),
};

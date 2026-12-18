// Puerta de acceso: solo entra quien llega con el enlace secreto del QR
// (`/?clave=…`) o quien ya entró antes con ese enlace y conserva la cookie.
// A cualquier otro se le responde 404, como si la web no existiera.
import { createHmac, timingSafeEqual } from 'node:crypto';

export const NOMBRE_COOKIE = 'yess38_acceso';
const UN_ANIO = 60 * 60 * 24 * 365;
const PUBLICAS = new Set(['/robots.txt']);

/** Valor de la cookie: deriva de la clave, así que cambiar la clave revoca todos los móviles. */
export function valorCookie(clave) {
  return createHmac('sha256', clave).update('acceso-v1').digest('base64url');
}

function iguales(a, b) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

function leerCookie(cabecera, nombre) {
  for (const trozo of cabecera.split(';')) {
    const i = trozo.indexOf('=');
    if (i > 0 && trozo.slice(0, i).trim() === nombre) return trozo.slice(i + 1).trim();
  }
  return '';
}

/**
 * @param {{ ruta: string, query: string, cookie: string }} peticion
 * @param {string} clave  la clave secreta (variable de entorno CLAVE_ACCESO)
 */
export function decidir({ ruta, query, cookie }, clave) {
  if (ruta === '/salud') return { tipo: 'salud' };
  if (PUBLICAS.has(ruta)) return { tipo: 'servir' };
  // Sin clave configurada (o demasiado corta) la web queda cerrada para todos.
  if (!clave || clave.length < 16) return { tipo: 'no-encontrado' };

  const params = new URLSearchParams(query);
  const dada = params.get('clave');
  if (dada !== null) {
    if (!iguales(dada, clave)) return { tipo: 'no-encontrado' };
    params.delete('clave');
    const resto = params.toString();
    return {
      tipo: 'entrar',
      destino: ruta + (resto ? `?${resto}` : ''),
      cookie: `${NOMBRE_COOKIE}=${valorCookie(clave)}; Path=/; Max-Age=${UN_ANIO}; HttpOnly; Secure; SameSite=Lax`,
    };
  }

  const tiene = leerCookie(cookie, NOMBRE_COOKIE);
  if (tiene && iguales(tiene, valorCookie(clave))) return { tipo: 'servir' };
  return { tipo: 'no-encontrado' };
}

const esObjeto = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v);

/** Rutas (en orden de documento) de todo nodo con `provisional: true` o `src: null`. */
export function buscarProvisionales(contenido: unknown, ruta = ''): string[] {
  const rutas: string[] = [];
  if (Array.isArray(contenido)) {
    contenido.forEach((v, i) => rutas.push(...buscarProvisionales(v, `${ruta}[${i}]`)));
  } else if (esObjeto(contenido)) {
    if (contenido.provisional === true || contenido.src === null) rutas.push(ruta);
    for (const [k, v] of Object.entries(contenido)) {
      rutas.push(...buscarProvisionales(v, ruta ? `${ruta}.${k}` : k));
    }
  }
  return rutas;
}

export function comprobarProvisionales(contenido: Record<string, unknown>, permitir: boolean): void {
  const rutas = Object.entries(contenido).flatMap(([clave, valor]) => buscarProvisionales(valor, clave));
  if (rutas.length > 0 && !permitir) {
    throw new Error(`Contenido provisional encontrado (usa build:previa para permitirlo):\n${rutas.join('\n')}`);
  }
}

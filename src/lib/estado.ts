export interface Estado {
  invitacionAbierta: boolean;
  velasEncendidas: number[];
  regaloRevelado: boolean;
}

export const ESTADO_INICIAL: Estado = {
  invitacionAbierta: false,
  velasEncendidas: [],
  regaloRevelado: false,
};

const CLAVE = 'nuri40.estado.v1';

function copiaInicial(): Estado {
  return { ...ESTADO_INICIAL, velasEncendidas: [...ESTADO_INICIAL.velasEncendidas] };
}

function almacenPorDefecto(): Storage | undefined {
  try {
    return globalThis.localStorage ?? undefined;
  } catch {
    return undefined;
  }
}

export function leerEstado(almacen?: Storage): Estado {
  try {
    const a = almacen ?? almacenPorDefecto();
    const crudo = a?.getItem(CLAVE);
    if (!crudo) return copiaInicial();
    const dato: unknown = JSON.parse(crudo);
    if (typeof dato !== 'object' || dato === null || Array.isArray(dato)) return copiaInicial();
    const d = dato as Record<string, unknown>;
    const estado = copiaInicial();
    if (typeof d.invitacionAbierta === 'boolean') estado.invitacionAbierta = d.invitacionAbierta;
    if (typeof d.regaloRevelado === 'boolean') estado.regaloRevelado = d.regaloRevelado;
    if (Array.isArray(d.velasEncendidas)) {
      estado.velasEncendidas = d.velasEncendidas.filter((n): n is number => Number.isInteger(n));
    }
    return estado;
  } catch {
    return copiaInicial();
  }
}

export function guardarEstado(e: Estado, almacen?: Storage): void {
  try {
    (almacen ?? almacenPorDefecto())?.setItem(CLAVE, JSON.stringify(e));
  } catch {
    // sin almacenamiento: la sesión sigue funcionando sin persistir
  }
}

export function reiniciarEstado(almacen?: Storage): void {
  try {
    (almacen ?? almacenPorDefecto())?.removeItem(CLAVE);
  } catch {
    // ignorado a propósito
  }
}

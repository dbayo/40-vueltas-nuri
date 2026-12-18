import type { Estado } from './estado';

export function encenderVela(e: Estado, n: number): Estado {
  if (e.velasEncendidas.includes(n)) return { ...e, velasEncendidas: [...e.velasEncendidas] };
  return { ...e, velasEncendidas: [...e.velasEncendidas, n].sort((a, b) => a - b) };
}

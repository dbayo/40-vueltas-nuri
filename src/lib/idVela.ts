let contador = 0;

/** Id determinista por build para los degradados SVG de cada vela. */
export function idVela(): string {
  contador += 1;
  return `v${contador}`;
}


/** Pausa entre encender la vela y abrir el resto, para que se vea prender. */
const RETARDO_MS = 900;

function movimientoReducido(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function iniciarPortada(): void {
  const portada = document.getElementById('c00');
  const boton = portada?.querySelector<HTMLButtonElement>('[data-encender]');
  const vela = portada?.querySelector<HTMLElement>('.vela');
  if (!portada || !boton || !vela) return;

  const textoAbierta = boton.dataset.textoAbierta ?? boton.textContent ?? '';
  // No se guarda entre visitas: cada carga empieza con la vela apagada.
  let abierta = false;
  let encendiendo = false;

  const encender = () => {
    vela.classList.add('encendida');
    portada.classList.add('encendida');
  };

  const irAlSiguiente = () => {
    document.getElementById('c01')?.scrollIntoView({
      behavior: movimientoReducido() ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  boton.addEventListener('click', () => {
    if (abierta) {
      irAlSiguiente();
      return;
    }
    if (encendiendo) return;
    encendiendo = true;

    encender();
    window.dispatchEvent(new CustomEvent('yess:abierta'));

    const abrir = () => {
      document.documentElement.removeAttribute('data-cerrada');
      boton.textContent = textoAbierta;
      abierta = true;
      encendiendo = false;
      irAlSiguiente();
    };

    if (movimientoReducido()) abrir();
    else window.setTimeout(abrir, RETARDO_MS);
  });
}

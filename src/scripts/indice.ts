import { reiniciarEstado } from '../lib/estado';

export function iniciarIndice(): void {

  const boton = document.querySelector<HTMLButtonElement>('[data-indice-abrir]');
  const dialogo = document.querySelector<HTMLDialogElement>('[data-indice]');

  if (boton && dialogo) {
    const abrir = () => {
      if (!dialogo.open) dialogo.showModal();
    };
    const cerrar = () => {
      if (dialogo.open) dialogo.close();
      boton.focus({ preventScroll: true });
    };

    boton.addEventListener('click', abrir);
    dialogo.querySelector('[data-indice-cerrar]')?.addEventListener('click', cerrar);
    // Escape cierra de serie; al cerrar, el foco vuelve al botón.
    dialogo.addEventListener('close', () => boton.focus({ preventScroll: true }));

    // Al pulsar un capítulo se cierra y el enlace hace su salto de ancla.
    dialogo.querySelectorAll('[data-indice-enlace]').forEach((a) => {
      a.addEventListener('click', () => dialogo.close());
    });

    // Se esconde al bajar y reaparece al subir, arriba del todo, al final o con foco.
    const UMBRAL = 8;
    let ultimo = window.scrollY;
    let pendiente = false;
    const mostrar = (si: boolean) => boton.toggleAttribute('data-oculto', !si);
    const actualizar = () => {
      pendiente = false;
      const y = window.scrollY;
      const alFinal = y + window.innerHeight >= document.documentElement.scrollHeight - 8;
      if (y < 80 || alFinal) {
        mostrar(true);
        ultimo = y;
      } else if (Math.abs(y - ultimo) >= UMBRAL) {
        mostrar(y < ultimo);
        ultimo = y;
      }
    };
    window.addEventListener(
      'scroll',
      () => {
        if (pendiente) return;
        pendiente = true;
        requestAnimationFrame(actualizar);
      },
      { passive: true },
    );
    boton.addEventListener('focus', () => mostrar(true));

    dialogo.querySelector('[data-indice-reiniciar]')?.addEventListener('click', () => {
      reiniciarEstado();
      try {
        history.scrollRestoration = 'manual';
      } catch {
        // sin control de restauración: el scrollTo de abajo basta
      }
      history.replaceState(null, '', location.pathname + location.search);
      window.scrollTo(0, 0);
      location.reload();
    });
  }
}

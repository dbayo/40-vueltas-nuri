/**
 * Capítulo 13: la foto se aclara al entrar en pantalla y «Volver al principio»
 * sube sin reiniciar nada. Sin JavaScript la foto ya está clara y el botón es
 * un enlace a #c00.
 */
export function iniciarCierre(): void {
  const raiz = document.querySelector<HTMLElement>('#c13');
  if (!raiz) return;
  const quieta = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const portada = raiz.querySelector<HTMLElement>('[data-cierre-foto]');
  if (portada && (quieta || !('IntersectionObserver' in window))) portada.classList.add('clara');
  if (portada && !quieta && 'IntersectionObserver' in window) {
    // `data-js` ya lo puso el script en línea; esto cubre su ausencia.
    portada.setAttribute('data-js', '');
    portada.setAttribute('data-listo', '');
    const obs = new IntersectionObserver(
      (entradas) => {
        if (!entradas.some((e) => e.isIntersecting)) return;
        portada.classList.add('clara');
        obs.disconnect();
      },
      { threshold: 0.35 },
    );
    obs.observe(portada);
  }

  const volver = raiz.querySelector<HTMLAnchorElement>('[data-volver]');
  volver?.addEventListener('click', (ev) => {
    ev.preventDefault();
    window.scrollTo({ top: 0, behavior: quieta ? 'auto' : 'smooth' });
    const inicio = document.querySelector<HTMLElement>('#c00');
    if (inicio) {
      inicio.setAttribute('tabindex', '-1');
      inicio.focus({ preventScroll: true });
    }
  });
}

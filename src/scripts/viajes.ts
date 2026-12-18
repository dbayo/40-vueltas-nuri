const SIN_MOVIMIENTO = '(prefers-reduced-motion: reduce)';

/**
 * Los sellos de cada viaje «caen» sobre la portada al entrar en pantalla.
 * Sin JavaScript o con movimiento reducido se quedan quietos y visibles:
 * solo se ocultan (`data-anim`) cuando de verdad se van a animar.
 */
export function iniciarViajes(): void {
  const sellos = document.querySelectorAll<HTMLElement>('[data-sello-cae]');
  if (sellos.length === 0) return;
  if (window.matchMedia(SIN_MOVIMIENTO).matches || !('IntersectionObserver' in window)) return;

  const observador = new IntersectionObserver(
    (entradas) => {
      for (const e of entradas) {
        if (!e.isIntersecting) continue;
        (e.target as HTMLElement).classList.add('cae');
        observador.unobserve(e.target);
      }
    },
    { threshold: 0.6 },
  );
  sellos.forEach((s) => {
    s.setAttribute('data-anim', '');
    observador.observe(s);
  });
}

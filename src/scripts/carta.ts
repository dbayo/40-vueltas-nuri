/**
 * Capítulo 11: el sobre se abre con un botón real y la carta aparece.
 * Con movimiento reducido (o sin JavaScript) la carta se ve abierta y el
 * sobre ni se muestra. El audio, si existe, nunca arranca solo.
 */
export function iniciarCarta(): void {
  const raiz = document.querySelector<HTMLElement>('#c11');
  if (!raiz) return;

  const escena = raiz.querySelector<HTMLElement>('[data-carta-escena]');
  const sobre = escena?.querySelector<HTMLButtonElement>('[data-sobre]');
  const hoja = escena?.querySelector<HTMLElement>('[data-hoja]');
  if (escena && sobre && hoja) {
    const quieta = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!quieta) {
      escena.setAttribute('data-js', '');
      sobre.hidden = false;
      sobre.addEventListener('click', () => {
        if (sobre.getAttribute('aria-expanded') === 'true') return;
        sobre.setAttribute('aria-expanded', 'true');
        sobre.setAttribute('aria-label', 'Sobre abierto');
        escena.classList.add('abierta');
        hoja.focus({ preventScroll: true });
        hoja.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      });
    }
  }

  const caja = raiz.querySelector<HTMLElement>('[data-audio-caja]');
  const audio = caja?.querySelector<HTMLAudioElement>('[data-audio]');
  const reproductor = caja?.querySelector<HTMLElement>('[data-reproductor]');
  const play = caja?.querySelector<HTMLButtonElement>('[data-play]');
  const barra = caja?.querySelector<HTMLProgressElement>('[data-barra]');
  if (!audio || !reproductor || !play || !barra) return;

  audio.controls = false;
  reproductor.hidden = false;
  const etiqueta = (sonando: boolean) => {
    const t = sonando ? 'Pausar' : 'Escuchar';
    play.textContent = t;
    play.setAttribute('aria-label', sonando ? 'Pausar la carta' : 'Escuchar la carta');
  };
  play.addEventListener('click', () => {
    if (audio.paused) void audio.play().catch(() => etiqueta(false));
    else audio.pause();
  });
  audio.addEventListener('play', () => etiqueta(true));
  audio.addEventListener('pause', () => etiqueta(false));
  audio.addEventListener('ended', () => { etiqueta(false); barra.value = 0; });
  audio.addEventListener('timeupdate', () => {
    barra.value = audio.duration ? (audio.currentTime / audio.duration) * 100 : 0;
  });
  audio.addEventListener('error', () => { reproductor.hidden = true; audio.controls = true; });
}

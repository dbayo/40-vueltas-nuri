/**
 * Capítulo 07: el reproductor de Spotify solo se inserta al tocar «Escuchar».
 * Sin JavaScript, o sin tocar, no se carga nada de Spotify; el enlace sigue
 * funcionando como enlace normal a una pestaña nueva.
 */
export function iniciarBandaSonora(): void {
  const raiz = document.querySelector<HTMLElement>('#c07');
  if (!raiz) return;

  raiz.querySelectorAll<HTMLAnchorElement>('[data-spotify-id]').forEach((enlace) => {
    const id = enlace.dataset.spotifyId;
    if (!id || !/^[A-Za-z0-9]+$/.test(id)) return;
    enlace.addEventListener('click', (ev) => {
      const sitio = enlace.closest('[data-cancion]')?.querySelector<HTMLElement>('[data-reproductor]');
      if (!sitio || sitio.querySelector('iframe')) return;
      ev.preventDefault();
      const marco = document.createElement('iframe');
      marco.src = `https://open.spotify.com/embed/track/${id}`;
      marco.title = 'Reproductor de Spotify';
      marco.width = '100%';
      marco.height = '152';
      marco.loading = 'lazy';
      marco.allow = 'encrypted-media';
      marco.setAttribute('frameborder', '0');
      sitio.appendChild(marco);
      sitio.hidden = false;
      enlace.hidden = true;
      marco.focus();
    });
  });
}

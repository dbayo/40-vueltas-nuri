import { guardarEstado, leerEstado } from '../lib/estado';
import { DURACION_CONFETI, crearParticulas, posicion } from '../lib/confeti';

const TEXTO_REPETIR = 'Vuelve a encenderla';
const PARTICULAS = 40;
const ALTO_CONFETI = 520;

const espera = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

/**
 * Confeti en un <canvas> que se crea al lanzarlo y se retira al terminar.
 * Devuelve una función para cortarlo antes de tiempo.
 */
function lanzarConfeti(escena: HTMLElement): () => void {
  const lienzo = document.createElement('canvas');
  const ctx = lienzo.getContext('2d');
  if (!ctx) return () => {};

  const margen = parseFloat(getComputedStyle(escena.closest('section') ?? escena).paddingLeft) || 0;
  const ancho = escena.clientWidth + margen * 2;
  const alto = ALTO_CONFETI;
  const ppp = Math.min(window.devicePixelRatio || 1, 2);
  lienzo.className = 'confeti';
  lienzo.setAttribute('aria-hidden', 'true');
  lienzo.width = Math.round(ancho * ppp);
  lienzo.height = Math.round(alto * ppp);
  lienzo.style.width = `${ancho}px`;
  lienzo.style.height = `${alto}px`;
  escena.prepend(lienzo);

  const raiz = getComputedStyle(document.documentElement);
  const dorado = raiz.getPropertyValue('--dorado').trim();
  const crema = raiz.getPropertyValue('--marfil').trim();
  const particulas = crearParticulas(PARTICULAS, ancho, [dorado, dorado, crema]);

  let pedido = 0;
  const inicio = performance.now();
  const terminar = () => {
    cancelAnimationFrame(pedido);
    lienzo.remove();
  };
  const fotograma = (ahora: number) => {
    const t = ahora - inicio;
    ctx.setTransform(ppp, 0, 0, ppp, 0, 0);
    ctx.clearRect(0, 0, ancho, alto);
    for (const p of particulas) {
      const pose = posicion(p, t, alto);
      ctx.save();
      ctx.globalAlpha = pose.opacidad;
      ctx.translate(pose.x, pose.y);
      ctx.rotate(pose.angulo);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.ancho / 2, -p.largo / 2, p.ancho, p.largo);
      if (p.color === crema) {
        // La crema sobre fondo cálido necesita un hilo dorado para leerse.
        ctx.strokeStyle = dorado;
        ctx.lineWidth = 0.6;
        ctx.strokeRect(-p.ancho / 2, -p.largo / 2, p.ancho, p.largo);
      }
      ctx.restore();
    }
    if (t < DURACION_CONFETI) pedido = requestAnimationFrame(fotograma);
    else terminar();
  };
  pedido = requestAnimationFrame(fotograma);
  return terminar;
}

/**
 * Capítulo 12: la última vela. Encenderla calienta el fondo, suelta un
 * confeti breve y revela la tarjeta; queda guardado y se puede repetir.
 * Sin JavaScript o con movimiento reducido la tarjeta está siempre visible
 * (y sin confeti).
 */
export function iniciarRegalo(): void {
  const raiz = document.querySelector<HTMLElement>('#c12');
  const escena = raiz?.querySelector<HTMLElement>('[data-regalo-escena]');
  const boton = escena?.querySelector<HTMLButtonElement>('[data-regalo-boton]');
  const tarjeta = escena?.querySelector<HTMLElement>('[data-tarjeta]');
  const vela = escena?.querySelector<HTMLElement>('.vela');
  if (!raiz || !escena || !boton || !tarjeta || !vela) return;

  const quieta = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Solo con movimiento la tarjeta se oculta hasta encender la vela; entonces
  // el botón es un desplegable honesto. Si no, es una acción simple.
  if (!quieta) {
    escena.setAttribute('data-js', '');
    boton.setAttribute('aria-controls', tarjeta.id);
    boton.setAttribute('aria-expanded', 'false');
  }
  boton.hidden = false;

  const encender = (si: boolean) => {
    vela.classList.toggle('encendida', si);
    raiz.classList.toggle('calida', si);
  };
  const mostrar = (si: boolean) => {
    escena.classList.toggle('abierta', si);
    if (!quieta) boton.setAttribute('aria-expanded', String(si));
  };

  if (leerEstado().regaloRevelado) {
    // Al volver: vela encendida y tarjeta visible, sin repetir la transición.
    raiz.classList.add('sin-paso');
    encender(true);
    mostrar(true);
    boton.textContent = TEXTO_REPETIR;
    requestAnimationFrame(() => requestAnimationFrame(() => raiz.classList.remove('sin-paso')));
  }

  let ocupado = false;
  let cortarConfeti = () => {};
  boton.addEventListener('click', async () => {
    if (ocupado) return;
    ocupado = true;
    try {
      if (vela.classList.contains('encendida')) {
        // Repetir: se apaga un instante y vuelve a prender.
        cortarConfeti();
        encender(false);
        mostrar(false);
        await espera(quieta ? 250 : 600);
      }
      encender(true);
      guardarEstado({ ...leerEstado(), regaloRevelado: true });
      if (!quieta) {
        await espera(350);
        cortarConfeti = lanzarConfeti(escena);
        await espera(450);
      }
      mostrar(true);
      boton.textContent = TEXTO_REPETIR;
      tarjeta.focus({ preventScroll: true });
      if (!quieta) tarjeta.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    } finally {
      ocupado = false;
    }
  });
}

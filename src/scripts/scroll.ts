import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { fraccionDeScroll } from '../lib/progreso';

/** Clase que oculta los `[data-revelar]` hasta que ScrollTrigger los revela. */
const CLASE_LISTO = 'js-listo';
const CON_MOVIMIENTO = '(prefers-reduced-motion: no-preference)';

let iniciado = false;

/** Actualiza `--progreso` en <html>, como mucho una vez por fotograma. */
function iniciarProgreso(): () => void {
  const raiz = document.documentElement;
  let pendiente = false;

  const actualizar = () => {
    pendiente = false;
    const f = fraccionDeScroll(window.scrollY, raiz.scrollHeight, window.innerHeight);
    raiz.style.setProperty('--progreso', f.toFixed(4));
  };
  const programar = () => {
    if (pendiente) return;
    pendiente = true;
    requestAnimationFrame(actualizar);
  };

  window.addEventListener('scroll', programar, { passive: true });
  window.addEventListener('resize', programar, { passive: true });
  actualizar();
  return programar;
}

/** Revela cada `[data-revelar]` una sola vez al entrar en pantalla. */
function crearRevelados(): void {
  gsap.utils.toArray<HTMLElement>('[data-revelar]').forEach((el) => {
    const esFoto = el.dataset.revelar === 'foto';
    gsap.fromTo(
      el,
      { autoAlpha: 0, y: esFoto ? 0 : 24 },
      {
        autoAlpha: 1,
        y: 0,
        duration: esFoto ? 1.4 : 1,
        ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      },
    );
  });
}

/** El «37» se desliza un poco más lento que la página: solo `transform`. */
function crearParalaje(): void {
  gsap.utils.toArray<HTMLElement>('[data-paralaje]').forEach((el) => {
    gsap.fromTo(
      el,
      { y: 0 },
      {
        y: 32,
        ease: 'none',
        scrollTrigger: {
          trigger: el.closest('section') ?? el,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      },
    );
  });
}

/** Ruta de error: que ningún `[data-revelar]` se quede oculto. */
function mostrarTodo(error: unknown): void {
  document.documentElement.classList.remove(CLASE_LISTO);
  console.error(error);
  const selector = '[data-revelar], [data-paralaje]';
  try {
    gsap.killTweensOf(selector);
    gsap.set(selector, { clearProps: 'all' });
  } catch {
    document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
      el.style.removeProperty('opacity');
      el.style.removeProperty('visibility');
      el.style.removeProperty('transform');
    });
  }
}

export function iniciarScroll(): void {
  if (iniciado) return;
  iniciado = true;

  const raiz = document.documentElement;
  const programarProgreso = iniciarProgreso();
  const estaCerrada = () => raiz.hasAttribute('data-cerrada');

  try {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    // Fuera de esta consulta (movimiento reducido) no se oculta ni se anima nada;
    // si la preferencia cambia, gsap revierte todo y quitamos la clase.
    mm.add(CON_MOVIMIENTO, (contexto) => {
      raiz.classList.add(CLASE_LISTO);
      let creados = false;
      // Método del contexto: lo que cree queda registrado y se revierte con él.
      const crear = contexto.add('crear', () => {
        if (creados || estaCerrada()) return;
        creados = true;
        crearRevelados();
        crearParalaje();
      }) as () => void;
      crear();

      // Mientras la portada está cerrada el resto tiene `display: none` y sus
      // posiciones no valen: se crean al abrirse (cada disparador calcula su
      // posición al nacer).
      const observador = new MutationObserver(() => {
        if (estaCerrada()) return;
        try {
          crear();
        } catch (error) {
          mostrarTodo(error);
        }
      });
      observador.observe(raiz, { attributes: true, attributeFilter: ['data-cerrada'] });

      return () => {
        observador.disconnect();
        raiz.classList.remove(CLASE_LISTO);
      };
    });
  } catch (error) {
    // Sin GSAP nada debe quedarse oculto.
    mostrarTodo(error);
  }

  // Al abrir la portada la página crece mucho. Orden en portada.ts: despacha
  // `yess:abierta` y después (al instante con movimiento reducido, o 900 ms
  // más tarde) quita `data-cerrada` y lanza el scrollIntoView hacia el c01.
  // No se llama a ScrollTrigger.refresh(): restaura el scroll y cortaría ese
  // desplazamiento suave, y no hace falta porque los disparadores se crean
  // justo al abrirse, con la maqueta ya definitiva (y ScrollTrigger se
  // refresca solo en `load` y `resize`). Aquí solo se recalcula el progreso.
  new MutationObserver(programarProgreso).observe(raiz, {
    attributes: true,
    attributeFilter: ['data-cerrada'],
  });
}

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const CON_MOVIMIENTO = '(prefers-reduced-motion: no-preference)';

let iniciado = false;

/**
 * La ruta de Vietnam se traza al bajar: cada tramo descubre su línea
 * (`stroke-dashoffset` de 1 a 0 con `pathLength="1"`) ligada al scroll, y cada
 * parada aparece cuando la línea llega a ella. El vuelo de vuelta es una línea
 * discontinua revelada por su máscara, que se traza igual.
 *
 * Sin JavaScript, con movimiento reducido o si algo falla, la ruta está entera
 * y todas las paradas visibles: el estado de partida solo lo pone GSAP dentro
 * de `matchMedia`, que lo revierte si cambia la preferencia.
 */
export function iniciarMapa(): void {
  if (iniciado) return;
  iniciado = true;

  const mapa = document.querySelector<HTMLElement>('[data-mapa]');
  if (!mapa) return;
  const raiz = document.documentElement;
  const estaCerrada = () => raiz.hasAttribute('data-cerrada');

  const tramos = Array.from(mapa.querySelectorAll<SVGPathElement>('[data-tramo]')).sort(
    (a, b) => Number(a.dataset.tramo) - Number(b.dataset.tramo),
  );
  const puntos = Array.from(mapa.querySelectorAll<SVGGElement>('[data-punto]'));
  if (tramos.length === 0) return;

  const punto = (j: string | undefined) => puntos.find((p) => p.dataset.punto === j);

  try {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add(CON_MOVIMIENTO, (contexto) => {
      let creado = false;
      const crear = contexto.add('crear', () => {
        if (creado || estaCerrada()) return;
        creado = true;

        // Cada tramo dura en proporción a su largo: el lápiz avanza a ritmo constante.
        const largos = tramos.map((t) => {
          try {
            return t.getTotalLength() || 1;
          } catch {
            return 1;
          }
        });
        const total = largos.reduce((s, l) => s + l, 0);

        const linea = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: mapa,
            start: 'top 70%',
            end: 'bottom 60%',
            scrub: 0.6,
          },
        });

        // El origen se ve desde el principio; el resto, al llegar la línea.
        // (El contexto revierte este `set` si cambia la preferencia de movimiento.)
        gsap.set(
          puntos.filter((p) => p.dataset.punto !== '0'),
          { opacity: 0 },
        );

        tramos.forEach((t, i) => {
          linea.fromTo(
            t,
            { strokeDashoffset: 1 },
            { strokeDashoffset: 0, duration: (largos[i] / total) * 10 },
          );
          const llega = punto(t.dataset.llega);
          if (llega && llega.dataset.punto !== '0') {
            linea.to(llega, { opacity: 1, duration: 0.35 }, '<85%');
          }
        });
      }) as () => void;
      crear();

      // Con la portada cerrada nada tiene posición todavía: se crea al abrirla.
      const observador = new MutationObserver(() => {
        if (estaCerrada()) return;
        try {
          crear();
        } catch (error) {
          mostrarEntero(error);
        }
      });
      observador.observe(raiz, { attributes: true, attributeFilter: ['data-cerrada'] });

      return () => observador.disconnect();
    });
  } catch (error) {
    mostrarEntero(error);
  }

  function mostrarEntero(error: unknown): void {
    console.error(error);
    const elementos = [...tramos, ...puntos];
    try {
      gsap.killTweensOf(elementos);
      gsap.set(elementos, { clearProps: 'all' });
    } catch {
      elementos.forEach((el) => {
        el.style.removeProperty('opacity');
        el.style.removeProperty('stroke-dashoffset');
      });
    }
  }
}

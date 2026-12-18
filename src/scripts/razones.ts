import { leerEstado, guardarEstado } from '../lib/estado';
import { encenderVela } from '../lib/velas';

const dosCifras = (n: number) => String(n).padStart(2, '0');

/**
 * Capítulo 09: cada vela se enciende al tocarla, se guarda en el estado y
 * muestra su razón en el panel. Sin el capítulo en la página, no hace nada.
 */
export function iniciarRazones(): void {
  const raiz = document.querySelector<HTMLElement>('#c09');
  if (!raiz) return;
  const botones = Array.from(raiz.querySelectorAll<HTMLButtonElement>('[data-razon]'));
  const panel = raiz.querySelector<HTMLElement>('[data-panel]');
  const numero = panel?.querySelector<HTMLElement>('[data-panel-numero]');
  const nn = numero?.querySelector<HTMLElement>('[data-panel-nn]');
  const texto = panel?.querySelector<HTMLElement>('[data-panel-texto]');
  const contador = raiz.querySelector<HTMLElement>('[data-contador]');
  const cuenta = contador?.querySelector<HTMLElement>('[data-cuenta]');
  if (botones.length === 0 || !panel || !numero || !nn || !texto || !contador || !cuenta) return;

  // Los textos salen de la lista que se ve sin JavaScript.
  const textos = new Map<number, HTMLElement>();
  raiz.querySelectorAll<HTMLElement>('[data-texto-razon]').forEach((el) => {
    textos.set(Number(el.dataset.textoRazon), el);
  });

  const total = botones.length;
  const encendidas = () => {
    const lista = leerEstado().velasEncendidas;
    return new Set(lista.filter((n) => n >= 1 && n <= total));
  };

  // El estado va en el nombre («Razón 05, encendida»): tocar otra vez no la
  // apaga, así que no es un botón de alternar.
  const pintar = (boton: HTMLButtonElement, encendida: boolean) => {
    const nombre = `Razón ${dosCifras(Number(boton.dataset.razon))}`;
    boton.setAttribute('aria-label', encendida ? `${nombre}, encendida` : nombre);
    boton.toggleAttribute('data-encendida', encendida);
    boton.querySelector('.vela')?.classList.toggle('encendida', encendida);
  };

  const contar = (cuantas: number) => {
    cuenta.textContent = String(cuantas);
    raiz.classList.toggle('calida', cuantas === total);
  };

  const mostrar = (n: number) => {
    nn.textContent = dosCifras(n);
    numero.hidden = false;
    const origen = textos.get(n);
    texto.replaceChildren(...(origen ? Array.from(origen.childNodes).map((c) => c.cloneNode(true)) : []));
    panel.classList.add('hay');
    // Reinicia la entrada del texto en cada vela.
    panel.classList.remove('nueva');
    void panel.offsetWidth;
    panel.classList.add('nueva');
    // Solo la vela `.vista` (la última encendida) titila; al cargar, ninguna.
    botones.forEach((b) => b.classList.toggle('vista', Number(b.dataset.razon) === n));
  };

  // Estado guardado: las encendidas siguen encendidas al volver. Si ya
  // estaban las 37, el fondo aparece cálido sin repetir la transición.
  const guardadas = encendidas();
  botones.forEach((b) => pintar(b, guardadas.has(Number(b.dataset.razon))));
  raiz.classList.add('sin-paso');
  contar(guardadas.size);
  // Fuerza el cálculo de estilos con la transición apagada antes de devolverla.
  void raiz.offsetWidth;
  raiz.classList.remove('sin-paso');

  raiz.setAttribute('data-js', '');
  contador.hidden = false;
  panel.hidden = false;

  botones.forEach((boton) => {
    boton.disabled = false;
    boton.addEventListener('click', () => {
      const n = Number(boton.dataset.razon);
      // Se relee el estado para no pisar lo que otros capítulos hayan guardado.
      guardarEstado(encenderVela(leerEstado(), n));
      // Sin almacenamiento la sesión sigue contando en memoria.
      guardadas.add(n);
      pintar(boton, true);
      mostrar(n);
      contar(guardadas.size);
    });
  });
}

const SIN_MOVIMIENTO = '(prefers-reduced-motion: reduce)';
const reducido = () => window.matchMedia(SIN_MOVIMIENTO).matches;

/** Las huellas aparecen de una en una al entrar; con movimiento reducido se quedan quietas. */
function iniciarRastros(): void {
  const rastros = document.querySelectorAll<HTMLElement>('[data-rastro]');
  if (rastros.length === 0 || reducido() || !('IntersectionObserver' in window)) return;
  const observador = new IntersectionObserver(
    (entradas) => {
      for (const e of entradas) {
        if (!e.isIntersecting) continue;
        (e.target as HTMLElement).classList.add('entra');
        observador.unobserve(e.target);
      }
    },
    { threshold: 0.4 },
  );
  rastros.forEach((r) => {
    r.setAttribute('data-anim', '');
    observador.observe(r);
  });
}

/** Cada pulsación muestra el siguiente mensaje, en rotación. */
function iniciarMensajes(): void {
  const raiz = document.querySelector<HTMLElement>('[data-mensajes]');
  const boton = raiz?.querySelector<HTMLButtonElement>('[data-siguiente]');
  const vivo = raiz?.querySelector<HTMLElement>('[data-vivo]');
  const caja = vivo?.parentElement;
  const textos = raiz ? Array.from(raiz.querySelectorAll<HTMLElement>('.msj-texto')) : [];
  if (!raiz || !boton || !vivo || !caja || textos.length === 0) return;

  raiz.setAttribute('data-js', '');
  boton.hidden = false;
  let i = -1;
  boton.addEventListener('click', () => {
    i = (i + 1) % textos.length;
    vivo.replaceChildren(...Array.from(textos[i].childNodes).map((n) => n.cloneNode(true)));
    caja.classList.add('hay');
    // Reinicia la animación de la huella en cada pulsación.
    caja.classList.remove('nueva');
    void caja.offsetWidth;
    caja.classList.add('nueva');
  });
}

/** Foto que se rasca: capa dorada en un canvas; ~50 % rascado y se desvanece. */
function iniciarRasca(): void {
  const raiz = document.querySelector<HTMLElement>('[data-rasca]');
  const canvas = raiz?.querySelector<HTMLCanvasElement>('[data-capa]');
  const boton = document.querySelector<HTMLButtonElement>('[data-descubrir]');
  // Con movimiento reducido (o sin canvas) la foto se ve directamente.
  if (!raiz || !canvas || !boton || reducido()) return;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return;

  let ancho = 0;
  let alto = 0;
  let dpr = 1;
  let listo = false;
  let descubierta = false;

  const estilo = getComputedStyle(raiz);
  const color = (nombre: string, defecto: string) => estilo.getPropertyValue(nombre).trim() || defecto;

  const pintarCapa = () => {
    ctx.globalCompositeOperation = 'source-over';
    const g = ctx.createLinearGradient(0, 0, ancho, alto);
    g.addColorStop(0, color('--dorado', '#C8AB7C'));
    g.addColorStop(0.5, color('--marfil', '#FFFCF7'));
    g.addColorStop(1, color('--dorado', '#C8AB7C'));
    ctx.globalAlpha = 1;
    ctx.fillStyle = color('--dorado', '#C8AB7C');
    ctx.fillRect(0, 0, ancho, alto);
    ctx.globalAlpha = 0.45;
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, ancho, alto);
    ctx.globalAlpha = 1;
    ctx.fillStyle = color('--marron', '#302722');
    ctx.font = `600 15px ${color('--sans', 'sans-serif')}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Rasca con el dedo', ancho / 2, alto / 2);
  };

  const medir = () => {
    const r = canvas.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return;
    if (Math.abs(r.width - ancho) < 1 && Math.abs(r.height - alto) < 1) return;
    ancho = r.width;
    alto = r.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(ancho * dpr);
    canvas.height = Math.round(alto * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    pintarCapa();
  };

  const descubrir = () => {
    if (descubierta) return;
    descubierta = true;
    canvas.classList.add('fuera');
    boton.hidden = true;
    const quitar = () => {
      canvas.hidden = true;
    };
    canvas.addEventListener('transitionend', quitar, { once: true });
    setTimeout(quitar, 1000);
    raiz.tabIndex = -1;
    raiz.focus({ preventScroll: true });
  };

  /** Fracción de la capa ya transparente, muestreando una rejilla. */
  const rascado = (): number => {
    const w = canvas.width;
    const h = canvas.height;
    const datos = ctx.getImageData(0, 0, w, h).data;
    const salto = Math.max(4, Math.round(8 * dpr));
    let total = 0;
    let vacios = 0;
    for (let y = 0; y < h; y += salto) {
      for (let x = 0; x < w; x += salto) {
        total++;
        if (datos[(y * w + x) * 4 + 3] < 128) vacios++;
      }
    }
    return total === 0 ? 0 : vacios / total;
  };

  let ultima: { x: number; y: number } | null = null;
  let medido = 0;
  const comprobar = (fuerza: boolean) => {
    const ahora = performance.now();
    if (!fuerza && ahora - medido < 250) return;
    medido = ahora;
    if (rascado() >= 0.5) descubrir();
  };
  const punto = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };
  const trazar = (a: { x: number; y: number }, b: { x: number; y: number }) => {
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 40;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  };

  canvas.addEventListener('pointerdown', (e) => {
    if (descubierta) return;
    ultima = punto(e);
    try {
      canvas.setPointerCapture(e.pointerId);
    } catch {
      /* sin captura sigue funcionando dentro del canvas */
    }
    trazar(ultima, ultima);
    e.preventDefault();
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!ultima || descubierta) return;
    const p = punto(e);
    trazar(ultima, p);
    ultima = p;
    comprobar(false);
  });
  const soltar = () => {
    if (!ultima) return;
    ultima = null;
    comprobar(true);
  };
  canvas.addEventListener('pointerup', soltar);
  canvas.addEventListener('pointercancel', () => {
    ultima = null;
  });
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());

  boton.addEventListener('click', descubrir);

  canvas.hidden = false;
  boton.hidden = false;
  medir();
  listo = true;
  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(() => {
      if (listo && !descubierta) medir();
    }).observe(canvas);
  }
}

export function iniciarLolete(): void {
  if (!document.querySelector('#c05')) return;
  iniciarRastros();
  iniciarMensajes();
  iniciarRasca();
}

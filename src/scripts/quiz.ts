import { nivelResultado } from '../lib/quiz';

/**
 * Capítulo 08: una pregunta por pantalla. Sin el capítulo en la página, no
 * hace nada. No guarda nada: cada visita empieza de cero.
 */
export function iniciarQuiz(): void {
  const raiz = document.querySelector<HTMLElement>('#c08');
  if (!raiz) return;
  const juego = raiz.querySelector<HTMLElement>('[data-juego]');
  const preguntas = Array.from(raiz.querySelectorAll<HTMLElement>('[data-pregunta]'));
  const resultado = raiz.querySelector<HTMLElement>('[data-resultado]');
  const cuenta = raiz.querySelector<HTMLElement>('[data-aciertos]');
  const mensajes = Array.from(raiz.querySelectorAll<HTMLElement>('[data-mensaje]'));
  const sobre = raiz.querySelector<HTMLButtonElement>('[data-sobre]');
  const sorpresa = raiz.querySelector<HTMLElement>('[data-sorpresa]');
  const repetir = raiz.querySelector<HTMLButtonElement>('[data-repetir]');
  if (!juego || preguntas.length === 0 || !resultado || !cuenta || !sobre || !sorpresa || !repetir) return;

  const total = preguntas.length;
  let actual = 0;
  let aciertos = 0;

  const mostrar = (i: number) => {
    preguntas.forEach((p, j) => { p.hidden = j !== i; });
    resultado.hidden = true;
  };

  const preparar = (p: HTMLElement) => {
    p.querySelectorAll<HTMLButtonElement>('[data-opcion]').forEach((b) => {
      b.removeAttribute('aria-disabled');
      b.removeAttribute('data-estado');
      b.setAttribute('aria-label', b.dataset.texto ?? '');
      const marca = b.querySelector<HTMLElement>('[data-marca]');
      if (marca) marca.textContent = '';
    });
    const feedback = p.querySelector<HTMLElement>('[data-feedback]');
    if (feedback) feedback.replaceChildren();
    const sig = p.querySelector<HTMLButtonElement>('[data-siguiente]');
    if (sig) sig.hidden = true;
    delete p.dataset.respondida;
  };

  const responder = (p: HTMLElement, boton: HTMLButtonElement) => {
    if (p.dataset.respondida) return;
    p.dataset.respondida = '1';
    const correcta = Number(p.dataset.correcta);
    const elegida = Number(boton.dataset.opcion);
    const acierto = elegida === correcta;
    if (acierto) aciertos += 1;

    p.querySelectorAll<HTMLButtonElement>('[data-opcion]').forEach((b) => {
      const i = Number(b.dataset.opcion);
      const texto = b.dataset.texto ?? '';
      const marca = b.querySelector<HTMLElement>('[data-marca]');
      b.setAttribute('aria-disabled', 'true');
      // El estado va en el nombre accesible, no en un atributo de alternar.
      if (i === correcta) {
        b.dataset.estado = 'correcta';
        b.setAttribute('aria-label', i === elegida ? `${texto}, tu respuesta, correcta` : `${texto}, la correcta`);
        if (marca) marca.textContent = 'Correcta';
      } else if (i === elegida) {
        b.dataset.estado = 'fallada';
        b.setAttribute('aria-label', `${texto}, tu respuesta, incorrecta`);
        if (marca) marca.textContent = 'Tu respuesta';
      }
    });

    const feedback = p.querySelector<HTMLElement>('[data-feedback]');
    const plantilla = p.querySelector<HTMLTemplateElement>('template[data-comentario]');
    if (feedback) {
      const titulo = document.createElement('p');
      titulo.className = 'fb-titulo';
      const opcionCorrecta = p.querySelector<HTMLElement>(`[data-opcion="${correcta}"]`)?.dataset.texto ?? '';
      titulo.textContent = acierto ? 'Correcto.' : `Casi. Era: ${opcionCorrecta}.`;
      const cuerpo = document.createElement('div');
      cuerpo.className = 'fb-texto';
      if (plantilla) cuerpo.append(plantilla.content.cloneNode(true));
      feedback.replaceChildren(titulo, cuerpo);
    }
    const sig = p.querySelector<HTMLButtonElement>('[data-siguiente]');
    if (sig) sig.hidden = false;
  };

  const terminar = () => {
    preguntas.forEach((p) => { p.hidden = true; });
    cuenta.textContent = `${aciertos} de ${total}`;
    const nivel = nivelResultado(aciertos, total);
    mensajes.forEach((m) => { m.hidden = Number(m.dataset.mensaje) !== nivel; });
    resultado.hidden = false;
    resultado.querySelector<HTMLElement>('[data-foco]')?.focus();
  };

  const irA = (i: number) => {
    actual = i;
    mostrar(i);
    preguntas[i].querySelector<HTMLElement>('[data-foco]')?.focus();
  };

  preguntas.forEach((p, i) => {
    p.querySelectorAll<HTMLButtonElement>('[data-opcion]').forEach((b) => {
      b.addEventListener('click', () => responder(p, b));
    });
    p.querySelector<HTMLButtonElement>('[data-siguiente]')?.addEventListener('click', () => {
      if (i + 1 < total) irA(i + 1);
      else terminar();
    });
  });

  sobre.addEventListener('click', () => {
    sorpresa.hidden = false;
    sobre.disabled = true;
    sobre.textContent = 'Sobre abierto';
    sorpresa.focus();
  });

  repetir.addEventListener('click', () => {
    aciertos = 0;
    preguntas.forEach(preparar);
    sorpresa.hidden = true;
    sobre.disabled = false;
    sobre.textContent = 'Abrir el sobre';
    irA(0);
  });

  preguntas.forEach(preparar);
  raiz.setAttribute('data-js', '');
  juego.hidden = false;
  mostrar(actual);
}

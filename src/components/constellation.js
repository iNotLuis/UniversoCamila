import { CONSTELLATION_LINKS, CONSTELLATION_MESSAGES } from '../data/messages.js';

export function initConstellation() {
  const section = document.getElementById('constelacion');
  if (!section) return;

  const linesSvg = CONSTELLATION_LINKS.map(([a, b]) => {
    const start = CONSTELLATION_MESSAGES[a];
    const end = CONSTELLATION_MESSAGES[b];
    if (!start || !end) return '';
    return `<line x1="${start.x}" y1="${start.y}" x2="${end.x}" y2="${end.y}" />`;
  }).join('');

  const starsHtml = CONSTELLATION_MESSAGES.map(
    (star) => `
      <button
        type="button"
        class="star-node"
        data-star-id="${star.id}"
        style="left: ${star.x}%; top: ${star.y}%;"
        aria-pressed="false"
        aria-label="Descubrir estrella ${star.id}"
      >
        <span class="star-node__core" aria-hidden="true">✦</span>
        <span class="star-node__num" aria-hidden="true">${star.id}</span>
      </button>
    `
  ).join('');

  section.innerHTML = `
    <div class="container">
      <header class="constellation__header reveal">
        <p class="constellation__eyebrow">Una constelación para ti</p>
        <h2 class="constellation__title">Pequeñas estrellas, grandes razones</h2>
        <p class="constellation__intro">
          Cada estrella guarda algo bonito que quisiera recordarte. Algunas son deseos, otras son
          pequeñas palabras y otras simplemente son maneras de decirte lo especial que eres.
        </p>
      </header>

      <div class="constellation__layout reveal">
        <div class="constellation__sky glass-card" role="group" aria-label="Mapa interactivo de 10 estrellas">
          <svg
            class="constellation__lines"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            ${linesSvg}
          </svg>
          ${starsHtml}
        </div>

        <aside class="constellation__panel glass-card" aria-live="polite">
          <div class="constellation__progress">
            <span id="constellationCount">0 de ${CONSTELLATION_MESSAGES.length} estrellas descubiertas</span>
          </div>
          <p class="constellation__tag" id="constellationTag">Toca una estrella</p>
          <blockquote class="constellation__quote" id="constellationQuote">
            «Elige cualquiera de las 10 estrellas para leer lo que guardé para ti».
          </blockquote>
        </aside>
      </div>
    </div>
  `;

  const starButtons = Array.from(section.querySelectorAll('.star-node'));
  const tagEl = document.getElementById('constellationTag');
  const quoteEl = document.getElementById('constellationQuote');
  const countEl = document.getElementById('constellationCount');

  const discovered = new Set();

  function selectStar(starId) {
    const item = CONSTELLATION_MESSAGES.find((s) => s.id === starId);
    if (!item) return;

    discovered.add(starId);

    starButtons.forEach((btn) => {
      const id = Number(btn.getAttribute('data-star-id'));
      const isSelected = id === starId;
      btn.classList.toggle('is-active', isSelected);
      btn.classList.toggle('is-discovered', discovered.has(id));
      btn.setAttribute('aria-pressed', String(isSelected));
    });

    if (tagEl) tagEl.textContent = `Estrella ${item.id} de ${CONSTELLATION_MESSAGES.length}`;
    if (quoteEl) {
      quoteEl.classList.remove('is-animating');
      void quoteEl.offsetWidth;
      quoteEl.textContent = `«${item.text}»`;
      quoteEl.classList.add('is-animating');
    }
    if (countEl) {
      countEl.textContent = `${discovered.size} de ${CONSTELLATION_MESSAGES.length} estrellas descubiertas`;
    }
  }

  starButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = Number(btn.getAttribute('data-star-id'));
      if (Number.isInteger(id)) selectStar(id);
    });
  });
}
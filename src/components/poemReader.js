import { POEMS } from '../data/poems.js';

function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function renderParagraphHtml(paragraph, highlightInitial) {
  const lines = paragraph.split('\n');
  const formattedLines = lines.map((line, lineIdx) => {
    if (lineIdx === 0 && line.length > 0) {
      const firstChar = line.charAt(0);
      const rest = line.slice(1);
      const initialClass = highlightInitial
        ? 'poem-initial poem-initial--secret'
        : 'poem-initial';
      return `<span class="${initialClass}">${escapeHtml(firstChar)}</span>${escapeHtml(rest)}`;
    }
    return escapeHtml(line);
  });

  return `<p class="poem-paragraph">${formattedLines.join('<br>')}</p>`;
}

export function initPoemReader() {
  const section = document.getElementById('poemas');
  if (!section) return;

  const cardsHtml = POEMS.map(
    (poem, idx) => `
      <article class="poem-card glass-card reveal" data-poem-index="${idx}">
        <div class="poem-card__body">
          <div class="poem-card__meta">
            <span class="poem-card__num">0${poem.order}</span>
          </div>
          <h3 class="poem-card__title">${escapeHtml(poem.title)}</h3>
          <p class="poem-card__excerpt">${escapeHtml(poem.paragraphs[0].replace(/\n/g, ' '))}</p>
          <button
            type="button"
            class="btn-ghost poem-card__open"
            data-open-poem="${idx}"
          >
            Leer poema
          </button>
        </div>
      </article>
    `
  ).join('');

  section.innerHTML = `
    <div class="container">
      <header class="poems__header reveal">
        <p class="poems__eyebrow">El rincón de nuestras palabras</p>
        <h2 class="poems__title">El rincón de nuestras palabras</h2>
        <p class="poems__description">
          Hay sentimientos que a veces no sé explicar hablando, pero que encuentran su lugar entre
          versos. Estas son algunas de las palabras que fui dejando en el camino, pequeños pedazos
          de lo que he sentido y de aquello que alguna vez quise decirte.
        </p>
      </header>

      <div class="poems__grid">
        ${cardsHtml}
      </div>
    </div>

    <div
      id="poemModal"
      class="poem-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="poemModalTitle"
      hidden
    >
      <div class="poem-modal__backdrop" data-close-poem="true"></div>
      <div class="poem-modal__dialog glass-card">
        <div class="poem-modal__top">
          <span class="poem-modal__counter" id="poemModalCounter">Poema 1 de 6</span>
          <button
            type="button"
            class="poem-modal__close"
            id="poemModalClose"
            aria-label="Cerrar poema"
          >
            ✕
          </button>
        </div>

        <h3 class="poem-modal__title" id="poemModalTitle"></h3>
        <div class="poem-modal__body" id="poemModalBody"></div>

        <div class="poem-secret" id="poemSecretBox" hidden>
          <p class="poem-secret__phrase">
            «Hay mensajes que no necesitan escribirse directamente para encontrar la forma de llegar al corazón».
          </p>
          <button
            type="button"
            class="btn-ghost poem-secret__toggle"
            id="poemSecretToggle"
            aria-expanded="false"
          >
            Revelar acróstico oculto
          </button>
          <p class="poem-secret__acrostic" id="poemSecretAcrostic" hidden>
            CAMILA TE AMO
          </p>
        </div>

        <div class="poem-modal__nav">
          <button type="button" class="btn-ghost" id="poemPrevBtn">← Anterior</button>
          <button type="button" class="btn-cosmic" id="poemNextBtn">Siguiente →</button>
        </div>
      </div>
    </div>
  `;

  const modal = document.getElementById('poemModal');
  const modalBody = document.getElementById('poemModalBody');
  const modalTitle = document.getElementById('poemModalTitle');
  const modalCounter = document.getElementById('poemModalCounter');
  const secretBox = document.getElementById('poemSecretBox');
  const secretToggle = document.getElementById('poemSecretToggle');
  const secretAcrostic = document.getElementById('poemSecretAcrostic');
  const closeBtn = document.getElementById('poemModalClose');
  const prevBtn = document.getElementById('poemPrevBtn');
  const nextBtn = document.getElementById('poemNextBtn');
  const backdrop = modal?.querySelector('.poem-modal__backdrop');

  let activeIndex = 0;
  let lastFocused = null;

  function renderPoem(index) {
    const poem = POEMS[index];
    if (!poem || !modalBody || !modalTitle) return;

    activeIndex = index;
    modalTitle.textContent = poem.title;
    if (modalCounter) {
      modalCounter.textContent = `Poema ${poem.order} de ${POEMS.length}`;
    }

    modalBody.innerHTML = poem.paragraphs
      .map((para) => renderParagraphHtml(para, Boolean(poem.hasAcrostic)))
      .join('');
    modalBody.scrollTop = 0;

    if (secretBox) secretBox.hidden = !poem.hasAcrostic;
    if (secretAcrostic) {
      secretAcrostic.hidden = true;
      secretAcrostic.classList.remove('is-revealed');
    }
    if (secretToggle) {
      secretToggle.setAttribute('aria-expanded', 'false');
      secretToggle.textContent = 'Revelar acróstico oculto';
    }

    if (prevBtn) prevBtn.disabled = index === 0;
    if (nextBtn) nextBtn.disabled = index === POEMS.length - 1;

    modal.classList.remove('is-animating');
    void modal.offsetWidth;
    modal.classList.add('is-animating');
  }

  function openPoem(index) {
    if (!modal) return;
    lastFocused = document.activeElement;
    renderPoem(index);
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    closeBtn?.focus();
  }

  function closePoem() {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  }

  section.querySelectorAll('[data-open-poem]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-open-poem'));
      if (Number.isInteger(idx)) openPoem(idx);
    });
  });

  secretToggle?.addEventListener('click', () => {
    if (!secretAcrostic) return;
    const expanded = secretToggle.getAttribute('aria-expanded') === 'true';
    const nextState = !expanded;
    secretToggle.setAttribute('aria-expanded', String(nextState));
    secretToggle.textContent = nextState ? 'Ocultar acróstico' : 'Revelar acróstico oculto';
    secretAcrostic.hidden = !nextState;
    secretAcrostic.classList.toggle('is-revealed', nextState);
  });

  closeBtn?.addEventListener('click', closePoem);
  backdrop?.addEventListener('click', closePoem);
  prevBtn?.addEventListener('click', () => {
    if (activeIndex > 0) renderPoem(activeIndex - 1);
  });
  nextBtn?.addEventListener('click', () => {
    if (activeIndex < POEMS.length - 1) renderPoem(activeIndex + 1);
  });

  document.addEventListener('keydown', (event) => {
    if (!modal || modal.hidden) return;
    if (event.key === 'Escape') closePoem();
    if (event.key === 'ArrowLeft' && activeIndex > 0) renderPoem(activeIndex - 1);
    if (event.key === 'ArrowRight' && activeIndex < POEMS.length - 1) {
      renderPoem(activeIndex + 1);
    }
  });
}
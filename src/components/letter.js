import { LETTER_BASE } from '../data/messages.js';

function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function initLetter() {
  const section = document.getElementById('carta');
  if (!section) return;

  const lines = LETTER_BASE.split('\n');
  const salutation = lines[0] || '';
  const bodyLines = lines.slice(1, -2);
  const signoff = lines.slice(-2);

  const paragraphsHtml = bodyLines
    .map((line) => `<p class="letter-sheet__p">${escapeHtml(line)}</p>`)
    .join('');

  section.innerHTML = `
    <div class="container">
      <header class="letter__header reveal">
        <p class="letter__eyebrow">Desde lo más sincero</p>
        <h2 class="letter__title">Una carta para mi niña</h2>
      </header>

      <div class="letter__stage reveal">
        <div class="envelope-card glass-card" id="envelopeCard">
          <button
            type="button"
            class="envelope"
            id="openLetterBtn"
            aria-expanded="false"
            aria-controls="letterSheet"
          >
            <span class="envelope__flap" aria-hidden="true"></span>
            <span class="envelope__pocket" aria-hidden="true"></span>
            <span class="envelope__seal" aria-hidden="true">✦</span>
            <span class="envelope__label">Toca el sobre para abrir la carta</span>
          </button>

          <article
            class="letter-sheet"
            id="letterSheet"
            aria-label="Carta para Camila"
            hidden
          >
            <div class="letter-sheet__top">
              <span class="letter-sheet__tag">28 de diciembre</span>
              <button
                type="button"
                class="btn-ghost letter-sheet__close"
                id="closeLetterBtn"
              >
                Guardar en el sobre
              </button>
            </div>

            <p class="letter-sheet__salutation">${escapeHtml(salutation)}</p>
            <div class="letter-sheet__body">
              ${paragraphsHtml}
            </div>
            <footer class="letter-sheet__signoff">
              ${signoff.map((s) => `<p>${escapeHtml(s)}</p>`).join('')}
            </footer>
          </article>
        </div>
      </div>
    </div>
  `;

  const openBtn = document.getElementById('openLetterBtn');
  const closeBtn = document.getElementById('closeLetterBtn');
  const sheet = document.getElementById('letterSheet');
  const card = document.getElementById('envelopeCard');

  function setOpen(isOpen) {
    if (!openBtn || !sheet || !card) return;
    openBtn.setAttribute('aria-expanded', String(isOpen));
    card.classList.toggle('is-open', isOpen);

    if (isOpen) {
      sheet.hidden = false;
      sheet.classList.remove('is-revealing');
      void sheet.offsetWidth;
      sheet.classList.add('is-revealing');
      closeBtn?.focus();
    } else {
      sheet.hidden = true;
      sheet.classList.remove('is-revealing');
      openBtn.focus();
    }
  }

  openBtn?.addEventListener('click', () => setOpen(true));
  closeBtn?.addEventListener('click', () => setOpen(false));
}
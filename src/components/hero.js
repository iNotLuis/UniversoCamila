export function initHero({ onEnter } = {}) {
  const section = document.getElementById('bienvenida');
  if (!section) return;

  section.innerHTML = `
    <div class="hero__halo" aria-hidden="true"></div>
    <div class="hero__content">
      <div class="moon" aria-hidden="true">
        <span class="moon__crater moon__crater--1"></span>
        <span class="moon__crater moon__crater--2"></span>
        <span class="moon__crater moon__crater--3"></span>
      </div>

      <p class="hero__eyebrow">Un universo entero para celebrar tu existencia</p>
      <h1 class="hero__name" aria-label="CAMILA">CAMILA</h1>
      <p class="hero__quote">«Hoy el universo tiene una razón más para brillar».</p>
      <p class="hero__message">
        «Feliz cumpleaños, Camila. Preparé un pequeño lugar en el universo solamente para ti».
      </p>

      <div class="hero__actions">
        <button type="button" id="enterUniverseBtn" class="btn-cosmic hero__cta">
          Entrar a mi universo
        </button>
      </div>
    </div>
  `;

  const enterBtn = document.getElementById('enterUniverseBtn');
  if (!enterBtn) return;

  enterBtn.addEventListener('click', () => {
    section.classList.add('is-entered');
    document.body.classList.add('universe-entered');

    const topNav = document.getElementById('topNav');
    if (topNav) {
      topNav.classList.add('is-visible');
    }

    if (typeof onEnter === 'function') {
      onEnter();
    }

    window.dispatchEvent(new CustomEvent('universo:enter'));

    const nextSection = document.getElementById('celebracion');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
}
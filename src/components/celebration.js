function getNextBirthdayTarget(now = new Date()) {
  const year = now.getFullYear();
  let target = new Date(year, 11, 28, 0, 0, 0, 0); // 28 de diciembre (mes 11)
  const endOfDay = new Date(year, 11, 28, 23, 59, 59, 999);

  if (now >= target && now <= endOfDay) {
    return { isToday: true, target };
  }

  if (now > endOfDay) {
    target = new Date(year + 1, 11, 28, 0, 0, 0, 0);
  }

  return { isToday: false, target };
}

function formatCountdown(now, target) {
  const diff = Math.max(0, target.getTime() - now.getTime());
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days: String(days),
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0')
  };
}

export function initCelebration() {
  const section = document.getElementById('celebracion');
  if (!section) return;

  section.innerHTML = `
    <div class="container">
      <article class="celebration__card glass-card reveal">
        <div class="celebration__sparkles" aria-hidden="true">
          <span class="sparkle sparkle--1">✦</span>
          <span class="sparkle sparkle--2">✧</span>
          <span class="sparkle sparkle--3">✦</span>
          <span class="sparkle sparkle--4">✧</span>
        </div>

        <div class="celebration__date-pill">
          <span class="celebration__date-dot" aria-hidden="true"></span>
          <span>28 de diciembre</span>
        </div>

        <p class="celebration__eyebrow">Hoy celebramos tu existencia</p>
        <h2 class="celebration__title">Hoy el universo celebra a alguien extraordinario</h2>

        <div class="celebration__body">
          <p>
            Hoy no es un día cualquiera. Hoy celebramos que hace un tiempo llegó al mundo una
            persona capaz de hacer más bonitos los pequeños momentos y de dejar huellas en quienes
            tienen la suerte de conocerla.
          </p>
          <p>
            Espero que este nuevo año de vida te encuentre sonriendo, cumpliendo tus sueños y
            descubriendo todas las cosas bonitas que todavía tiene preparadas la vida para ti.
          </p>
          <p>
            Que nunca te falten razones para sonreír, personas que te quieran bonito y momentos que
            quieras guardar para siempre.
          </p>
          <p class="celebration__farewell">Feliz cumpleaños, mi niña.</p>
        </div>

        <div class="celebration__countdown-box" aria-live="polite">
          <p class="celebration__countdown-label" id="birthdayStatusLabel">
            Cuenta regresiva hacia el 28 de diciembre
          </p>
          <div class="celebration__countdown" id="birthdayCountdown">
            <div class="countdown-unit">
              <span class="countdown-unit__value" id="cdDays">0</span>
              <span class="countdown-unit__label">días</span>
            </div>
            <div class="countdown-unit">
              <span class="countdown-unit__value" id="cdHours">00</span>
              <span class="countdown-unit__label">horas</span>
            </div>
            <div class="countdown-unit">
              <span class="countdown-unit__value" id="cdMinutes">00</span>
              <span class="countdown-unit__label">min</span>
            </div>
            <div class="countdown-unit">
              <span class="countdown-unit__value" id="cdSeconds">00</span>
              <span class="countdown-unit__label">seg</span>
            </div>
          </div>
        </div>
      </article>
    </div>
  `;

  const statusLabel = document.getElementById('birthdayStatusLabel');
  const countdownEl = document.getElementById('birthdayCountdown');
  const daysEl = document.getElementById('cdDays');
  const hoursEl = document.getElementById('cdHours');
  const minutesEl = document.getElementById('cdMinutes');
  const secondsEl = document.getElementById('cdSeconds');

  function tick() {
    const now = new Date();
    const { isToday, target } = getNextBirthdayTarget(now);

    if (isToday) {
      if (statusLabel) {
        statusLabel.textContent = '¡Hoy es 28 de diciembre! El cielo está de fiesta por ti.';
      }
      if (countdownEl) {
        countdownEl.innerHTML = `
          <div class="celebration__today-badge">
            ✦ Feliz cumpleaños, Camila · 28 de diciembre ✦
          </div>
        `;
      }
      return;
    }

    const parts = formatCountdown(now, target);
    if (statusLabel) {
      statusLabel.textContent = 'Tiempo hacia el próximo 28 de diciembre';
    }
    if (daysEl) daysEl.textContent = parts.days;
    if (hoursEl) hoursEl.textContent = parts.hours;
    if (minutesEl) minutesEl.textContent = parts.minutes;
    if (secondsEl) secondsEl.textContent = parts.seconds;
  }

  tick();
  const intervalId = window.setInterval(tick, 1000);

  window.addEventListener('beforeunload', () => {
    window.clearInterval(intervalId);
  });
}
export function initFarewell() {
  const section = document.getElementById('despedida');
  if (!section) return;

  section.innerHTML = `
    <div class="container">
      <div class="farewell__card glass-card reveal">
        <p class="farewell__eyebrow">Cierre del universo</p>
        <h2 class="farewell__title">Siempre en mis pensamientos</h2>
        <p class="farewell__quote">
          «Que este nuevo año te encuentre rodeada de paz, risas sinceras y todo aquello que haga brillar tu mirada».
        </p>
        <p class="farewell__body">
          Gracias por haber inspirado cada verso, cada estrella y cada rincón de este espacio.
          Aunque hoy nos separen distintos cielos, este universo queda encendido para recordarte lo
          mucho que vales.
        </p>
        <p class="farewell__signature">Feliz cumpleaños, Camila.</p>

        <div class="farewell__actions">
          <a href="#inicio" class="btn-cosmic">Volver al inicio</a>
          <a href="#carta" class="btn-ghost">Releer la carta</a>
        </div>
      </div>
    </div>
  `;
}
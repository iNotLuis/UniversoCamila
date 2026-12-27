const DEDICATION_TRACK = {
  title: 'Tú verás si me crees',
  artist: 'Rafa Pérez',
  src: './musica/tu-veras-si-me-crees.mp3'
};

export function initSpecialSong(musicController) {
  const section = document.getElementById('cancion-especial');
  if (!section) return;

  section.innerHTML = `
    <div class="container">
      <div class="special-song__card glass-card reveal">
        <p class="special-song__eyebrow">Nuestra canción</p>
        <h2 class="special-song__title">${DEDICATION_TRACK.title}</h2>
        <p class="special-song__artist">${DEDICATION_TRACK.artist}</p>
        <p class="special-song__dedication">
          Si te digo que sigo pensando en ti, tú verás si me crees.
        </p>
        <div class="special-song__actions">
          <button type="button" class="btn-cosmic" id="playSpecialBtn">
            ▶ Reproducir dedicatoria
          </button>
          <button type="button" class="btn-ghost" id="returnBaseBtn">
            ↺ Volver a la instrumental
          </button>
        </div>
        <p class="special-song__hint" id="specialSongStatus">
          La instrumental se pausa mientras suena la dedicatoria y vuelve al terminar.
        </p>
      </div>
    </div>
  `;

  const playBtn = document.getElementById('playSpecialBtn');
  const returnBtn = document.getElementById('returnBaseBtn');
  const statusEl = document.getElementById('specialSongStatus');

  playBtn?.addEventListener('click', async () => {
    if (!musicController) return;

    try {
      if (typeof musicController.playDedication === 'function') {
        await musicController.playDedication(DEDICATION_TRACK);
      } else if (typeof musicController.playTrack === 'function') {
        await musicController.playTrack(DEDICATION_TRACK);
      }
      if (statusEl) {
        statusEl.textContent = 'Reproduciendo dedicatoria (instrumental en pausa).';
      }
    } catch {
      if (statusEl) {
        statusEl.textContent =
          'No se pudo reproducir tu-veras-si-me-crees.mp3 desde public/musica/.';
      }
    }
  });

  returnBtn?.addEventListener('click', async () => {
    if (!musicController?.playBase) return;

    try {
      await musicController.playBase();
      if (statusEl) {
        statusEl.textContent = 'Reproduciendo instrumental de fondo.';
      }
    } catch {
      if (statusEl) {
        statusEl.textContent = 'No se pudo reanudar la instrumental.';
      }
    }
  });
}
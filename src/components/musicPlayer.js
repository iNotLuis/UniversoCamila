const BASE_TRACK = {
  title: 'Instrumental universo',
  artist: 'Fondo continuo',
  src: './musica/instrumental.mp3'
};

export function initMusicPlayer() {
  const existing = document.getElementById('musicPlayer');
  if (existing) existing.remove();

  const player = document.createElement('aside');
  player.id = 'musicPlayer';
  player.className = 'music-player';
  player.setAttribute('aria-label', 'Reproductor de música');
  player.innerHTML = `
    <button type="button" class="music-player__toggle" id="mpToggle" aria-label="Reproducir o pausar">▶</button>
    <div class="music-player__meta">
      <div class="music-player__eq" id="mpEq" aria-hidden="true">
        <span></span><span></span><span></span>
      </div>
      <div class="music-player__texts">
        <span class="music-player__title" id="mpTitle">${BASE_TRACK.title}</span>
        <span class="music-player__artist" id="mpArtist">${BASE_TRACK.artist}</span>
      </div>
    </div>
    <div class="music-player__volume-wrap">
      <input
        type="range"
        id="mpVolume"
        class="music-player__volume"
        min="0"
        max="1"
        step="0.05"
        value="0.7"
        aria-label="Volumen"
      />
    </div>
    <button
      type="button"
      class="music-player__return"
      id="mpReturnBase"
      title="Volver a la instrumental"
      aria-label="Volver a la instrumental"
      hidden
    >
      ↺
    </button>
    <div class="music-player__notice" id="mpNotice" hidden></div>
  `;
  document.body.appendChild(player);

  const baseAudio = new Audio(BASE_TRACK.src);
  baseAudio.loop = true;
  baseAudio.preload = 'auto';
  baseAudio.volume = 0.7;

  const dedicationAudio = new Audio();
  dedicationAudio.preload = 'auto';
  dedicationAudio.volume = 0.7;

  let mode = 'base';
  let wasBasePlayingBeforeDedication = false;

  const toggleBtn = document.getElementById('mpToggle');
  const returnBtn = document.getElementById('mpReturnBase');
  const titleEl = document.getElementById('mpTitle');
  const artistEl = document.getElementById('mpArtist');
  const eqEl = document.getElementById('mpEq');
  const volumeEl = document.getElementById('mpVolume');
  const noticeEl = document.getElementById('mpNotice');

  function setNotice(msg = '') {
    if (!noticeEl) return;
    noticeEl.textContent = msg;
    noticeEl.hidden = !msg;
  }

  function syncUi() {
    const activeAudio = mode === 'dedication' ? dedicationAudio : baseAudio;
    const isPlaying = !activeAudio.paused;

    if (toggleBtn) toggleBtn.textContent = isPlaying ? '❚❚' : '▶';
    if (eqEl) eqEl.classList.toggle('is-playing', isPlaying);
    if (returnBtn) returnBtn.hidden = mode !== 'dedication';
  }

  async function playBase() {
    mode = 'base';
    dedicationAudio.pause();
    if (titleEl) titleEl.textContent = BASE_TRACK.title;
    if (artistEl) artistEl.textContent = BASE_TRACK.artist;

    try {
      await baseAudio.play();
      setNotice('');
    } catch {
      setNotice('Toca ▶ para activar la instrumental.');
    }
    syncUi();
  }

  async function playDedication(track) {
    wasBasePlayingBeforeDedication = !baseAudio.paused;
    baseAudio.pause();

    mode = 'dedication';
    dedicationAudio.src = track.src;
    dedicationAudio.currentTime = 0;

    if (titleEl) titleEl.textContent = track.title;
    if (artistEl) artistEl.textContent = track.artist;

    try {
      await dedicationAudio.play();
      setNotice('');
    } catch {
      setNotice('No se pudo reproducir el MP3 de la dedicatoria.');
      if (wasBasePlayingBeforeDedication) {
        await playBase();
      }
    }
    syncUi();
  }

  toggleBtn?.addEventListener('click', async () => {
    const activeAudio = mode === 'dedication' ? dedicationAudio : baseAudio;
    if (activeAudio.paused) {
      try {
        await activeAudio.play();
        setNotice('');
      } catch {
        setNotice('Revisa que el archivo MP3 exista en public/musica/.');
      }
    } else {
      activeAudio.pause();
    }
    syncUi();
  });

  returnBtn?.addEventListener('click', () => {
    playBase();
  });

  volumeEl?.addEventListener('input', () => {
    const vol = Number(volumeEl.value);
    baseAudio.volume = vol;
    dedicationAudio.volume = vol;
  });

  dedicationAudio.addEventListener('ended', () => {
    if (wasBasePlayingBeforeDedication) {
      playBase();
    } else {
      mode = 'base';
      if (titleEl) titleEl.textContent = BASE_TRACK.title;
      if (artistEl) artistEl.textContent = BASE_TRACK.artist;
      syncUi();
    }
  });

  baseAudio.addEventListener('error', () => {
    setNotice('No se encontró la instrumental en public/musica/.');
    syncUi();
  });

  dedicationAudio.addEventListener('error', () => {
    setNotice('No se encontró tu-veras-si-me-crees.mp3 en public/musica/.');
    syncUi();
  });

  setNotice('Pulsa «Comenzar el viaje» para iniciar la instrumental.');
  syncUi();

  return {
    playBase,
    playDedication,
    playTrack: (track) => playDedication(track),
    togglePlay: () => toggleBtn?.click()
  };
}
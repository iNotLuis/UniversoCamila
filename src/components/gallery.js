const MEDIA_MODULES = import.meta.glob(
  '../assets/fotos/*.{jpg,jpeg,png,webp,gif,mp4,webm,mov}',
  { eager: true, import: 'default' }
);

const VIDEO_EXTENSIONS = /\.(mp4|webm|mov)(\?.*)?$/i;
const TILTS = ['tilt-left', 'tilt-right', 'tilt-none'];
const RATIOS = ['', 'polaroid--wide', 'polaroid--square'];

function formatLabelFromFilename(filename) {
  return filename
    .replace(/\.[^.]+$/, '')
    .replace(/[-_]+/g, ' ')
    .trim();
}

function buildMediaItems() {
  return Object.entries(MEDIA_MODULES)
    .map(([path, src]) => {
      const filename = path.split('/').pop() || 'recuerdo';
      const isVideo = VIDEO_EXTENSIONS.test(filename);
      const numericMatch = filename.match(/(\d+)/);
      const sortOrder = numericMatch ? Number(numericMatch[1]) : Number.MAX_SAFE_INTEGER;

      return {
        src,
        filename,
        label: formatLabelFromFilename(filename),
        isVideo,
        sortOrder
      };
    })
    .sort((a, b) => {
      if (a.sortOrder !== b.sortOrder) return a.sortOrder - b.sortOrder;
      return a.filename.localeCompare(b.filename, 'es');
    });
}

export function initGallery() {
  const section = document.getElementById('recuerdos');
  if (!section) return;

  const items = buildMediaItems();

  if (!items.length) {
    section.innerHTML = `
      <div class="container">
        <header class="gallery__header reveal">
          <p class="gallery__eyebrow">Álbum de recuerdos</p>
          <h2 class="gallery__title">Nuestros momentos</h2>
          <p class="gallery__intro">
            Aquí vivirán las fotos y videos que guardan lo que fuimos y lo que quedó en la memoria.
          </p>
        </header>
        <div class="gallery__empty glass-card reveal">
          <h3 class="gallery__empty-title">Aún no hay archivos en la carpeta</h3>
          <p class="gallery__empty-text">
            Coloca tus imágenes o videos en <code>src/assets/fotos/</code> y recarga para verlos aquí.
          </p>
        </div>
      </div>
    `;
    return;
  }

  const cardsHtml = items
    .map((item, idx) => {
      const tiltClass = TILTS[idx % TILTS.length];
      const ratioClass = RATIOS[idx % RATIOS.length];
      const mediaTag = item.isVideo
        ? `<video src="${item.src}" muted playsinline preload="metadata"></video><span class="polaroid__video-badge">▶ Video</span>`
        : `<img src="${item.src}" alt="${item.label}" loading="lazy" decoding="async" />`;

      return `
        <button
          type="button"
          class="polaroid ${tiltClass} ${ratioClass} reveal"
          data-media-index="${idx}"
          aria-label="Abrir recuerdo ${idx + 1}: ${item.label}"
        >
          <div class="polaroid__frame">
            ${mediaTag}
          </div>
          <div class="polaroid__footer">
            <span class="polaroid__caption">${item.label}</span>
            <span class="polaroid__mark" aria-hidden="true">✦</span>
          </div>
        </button>
      `;
    })
    .join('');

  section.innerHTML = `
    <div class="container">
      <header class="gallery__header reveal">
        <p class="gallery__eyebrow">Álbum de recuerdos</p>
        <h2 class="gallery__title">Nuestros momentos</h2>
        <p class="gallery__intro">
          Toca cualquier Polaroid para verla en grande o reproducir los videos.
        </p>
      </header>
      <div class="gallery__album">
        ${cardsHtml}
      </div>
    </div>

    <div id="galleryLightbox" class="lightbox" role="dialog" aria-modal="true" hidden>
      <div class="lightbox__backdrop" data-close-lightbox="true"></div>
      <div class="lightbox__dialog glass-card">
        <button type="button" class="lightbox__close" id="lightboxClose" aria-label="Cerrar">✕</button>
        <figure class="lightbox__figure">
          <div class="lightbox__stage" id="lightboxStage"></div>
          <figcaption class="lightbox__caption" id="lightboxCaption"></figcaption>
        </figure>
        <div class="poem-modal__nav">
          <button type="button" class="lightbox__nav" id="lightboxPrev" aria-label="Anterior">←</button>
          <p class="lightbox__counter" id="lightboxCounter">1 / ${items.length}</p>
          <button type="button" class="lightbox__nav" id="lightboxNext" aria-label="Siguiente">→</button>
        </div>
      </div>
    </div>
  `;

  const lightbox = document.getElementById('galleryLightbox');
  const stage = document.getElementById('lightboxStage');
  const caption = document.getElementById('lightboxCaption');
  const counter = document.getElementById('lightboxCounter');
  const closeBtn = document.getElementById('lightboxClose');
  const prevBtn = document.getElementById('lightboxPrev');
  const nextBtn = document.getElementById('lightboxNext');
  const backdrop = lightbox?.querySelector('.lightbox__backdrop');

  let activeIndex = 0;

  function renderSlide(index) {
    const item = items[index];
    if (!item || !stage) return;

    activeIndex = index;
    stage.innerHTML = item.isVideo
      ? `<video class="lightbox__video" src="${item.src}" controls autoplay playsinline></video>`
      : `<img class="lightbox__image" src="${item.src}" alt="${item.label}" />`;

    if (caption) caption.textContent = item.label;
    if (counter) counter.textContent = `${index + 1} / ${items.length}`;
  }

  function openLightbox(index) {
    if (!lightbox) return;
    renderSlide(index);
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    const video = stage?.querySelector('video');
    if (video) video.pause();
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  section.querySelectorAll('[data-media-index]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-media-index'));
      if (Number.isInteger(idx)) openLightbox(idx);
    });
  });

  closeBtn?.addEventListener('click', closeLightbox);
  backdrop?.addEventListener('click', closeLightbox);
  prevBtn?.addEventListener('click', () => {
    renderSlide((activeIndex - 1 + items.length) % items.length);
  });
  nextBtn?.addEventListener('click', () => {
    renderSlide((activeIndex + 1) % items.length);
  });
}
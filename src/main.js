import './styles/main.css';
import './styles/animations.css';
import './styles/responsive.css';
import { initStarfield } from './components/starfield.js';
import { initHero } from './components/hero.js';
import { initNavigation } from './components/navigation.js';
import { initMusicPlayer } from './components/musicPlayer.js';
import { initSpecialSong } from './components/specialSong.js';
import { initCelebration } from './components/celebration.js';
import { initGallery } from './components/gallery.js';
import { initPoemReader } from './components/poemReader.js';
import { initConstellation } from './components/constellation.js';
import { initLetter } from './components/letter.js';
import { initFarewell } from './components/farewell.js';

function initRevealObserver() {
  const els = Array.from(document.querySelectorAll('.reveal'));
  if (!els.length) return;

  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  els.forEach((el) => observer.observe(el));
}

initStarfield('starfield');
initHero();
initNavigation();

const musicController = initMusicPlayer();
initSpecialSong(musicController);

const startJourneyBtn = document.getElementById('startJourneyBtn');
startJourneyBtn?.addEventListener('click', () => {
  musicController?.playBase?.();
});

initCelebration();
initGallery();
initPoemReader();
initConstellation();
initLetter();
initFarewell();
initRevealObserver();
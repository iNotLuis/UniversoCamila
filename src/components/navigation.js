export function initNavigation() {
  const topNav = document.getElementById('topNav');
  const toggleBtn = document.getElementById('navToggle');
  const navLinksWrap = document.getElementById('navLinks');
  const progressFill = document.getElementById('progressFill');
  const scrollTopBtn = document.getElementById('scrollTopBtn');

  if (!topNav) return;

  const links = Array.from(topNav.querySelectorAll('a[href^="#"]'));

  function setMenuOpen(open) {
    topNav.classList.toggle('is-open', open);
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-expanded', String(open));
      toggleBtn.setAttribute(
        'aria-label',
        open ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'
      );
      const label = toggleBtn.querySelector('.top-nav__toggle-label');
      if (label) label.textContent = open ? 'Cerrar' : 'Menú';
    }
  }

  if (toggleBtn && navLinksWrap) {
    toggleBtn.addEventListener('click', () => {
      const isOpen = topNav.classList.contains('is-open');
      setMenuOpen(!isOpen);
    });

    document.addEventListener('click', (event) => {
      if (!topNav.classList.contains('is-open')) return;
      if (!topNav.contains(event.target)) {
        setMenuOpen(false);
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && topNav.classList.contains('is-open')) {
        setMenuOpen(false);
        toggleBtn.focus();
      }
    });
  }

  links.forEach((link) => {
    link.addEventListener('click', (event) => {
      const targetId = link.getAttribute('href');
      if (!targetId || !targetId.startsWith('#')) return;
      const target = document.querySelector(targetId);
      if (!target) return;

      event.preventDefault();
      setMenuOpen(false);
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  function updateScrollState() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const percent = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;

    if (progressFill) {
      progressFill.style.width = `${percent}%`;
    }

    if (scrollTopBtn) {
      const showBtn = scrollTop > window.innerHeight * 0.6;
      scrollTopBtn.hidden = !showBtn;
    }

    if (scrollTop > window.innerHeight * 0.45) {
      topNav.classList.add('is-visible');
    }
  }

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  const sections = links
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = `#${entry.target.id}`;
          links.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === id);
          });
        });
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.05 }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  window.addEventListener('scroll', updateScrollState, { passive: true });
  window.addEventListener(
    'resize',
    () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false);
      }
      updateScrollState();
    },
    { passive: true }
  );

  updateScrollState();
}
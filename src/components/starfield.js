export function initStarfield(canvasId = 'starfield') {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return () => {};

  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let width = 0;
  let height = 0;
  let dpr = 1;
  let stars = [];
  let shootingStars = [];
  let rafId = 0;
  let lastShootingAt = 0;

  function createStars() {
    const area = width * height;
    const targetCount = Math.min(140, Math.max(45, Math.floor(area / 9500)));
    const palette = [
      'rgba(248, 247, 255, 0.95)',
      'rgba(196, 181, 253, 0.9)',
      'rgba(232, 201, 122, 0.88)'
    ];

    stars = Array.from({ length: targetCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 0.6 + Math.random() * 1.7,
      baseAlpha: 0.25 + Math.random() * 0.7,
      speed: 0.006 + Math.random() * 0.02,
      phase: Math.random() * Math.PI * 2,
      driftY: (Math.random() - 0.5) * 0.08,
      color: palette[Math.floor(Math.random() * palette.length)]
    }));
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    createStars();
  }

  function spawnShootingStar(now) {
    if (reducedMotion || shootingStars.length >= 2) return;
    if (now - lastShootingAt < 5200) return;

    lastShootingAt = now;
    shootingStars.push({
      x: Math.random() * width * 0.8,
      y: Math.random() * height * 0.35,
      vx: 5.5 + Math.random() * 3,
      vy: 2.2 + Math.random() * 1.6,
      life: 1
    });
  }

  function render(now = 0) {
    ctx.clearRect(0, 0, width, height);

    for (const star of stars) {
      star.phase += star.speed;
      star.y += star.driftY;
      if (star.y < 0) star.y = height;
      if (star.y > height) star.y = 0;

      const alpha = reducedMotion
        ? star.baseAlpha
        : star.baseAlpha * (0.45 + 0.55 * Math.sin(star.phase));

      ctx.save();
      ctx.globalAlpha = Math.max(0.08, Math.min(1, alpha));
      ctx.fillStyle = star.color;
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    spawnShootingStar(now);

    shootingStars = shootingStars.filter((s) => s.life > 0);
    for (const s of shootingStars) {
      s.x += s.vx;
      s.y += s.vy;
      s.life -= 0.022;

      const grad = ctx.createLinearGradient(s.x, s.y, s.x - s.vx * 9, s.y - s.vy * 9);
      grad.addColorStop(0, `rgba(232, 201, 122, ${s.life})`);
      grad.addColorStop(1, 'rgba(232, 201, 122, 0)');

      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      ctx.lineTo(s.x - s.vx * 9, s.y - s.vy * 9);
      ctx.stroke();
    }

    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(render);
    }
  }

  resize();
  render(0);

  window.addEventListener('resize', resize, { passive: true });

  return () => {
    window.removeEventListener('resize', resize);
    if (rafId) window.cancelAnimationFrame(rafId);
  };
}
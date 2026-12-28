// Alecyber — site interactions
(() => {
  'use strict';

  // ---- Year ----
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ---- Sticky header scrolled state ----
  const header = document.getElementById('siteHeader');
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 10);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // ---- Mobile nav toggle ----
  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('mainNav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    });
    nav.addEventListener('click', e => {
      if (e.target.tagName === 'A' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // ---- Service card hover spotlight (--mx/--my) ----
  document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
      card.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
    });
  });

  // ---- Reveal-on-scroll ----
  const toReveal = document.querySelectorAll(
    '.section-head, .service-card, .step, .office-card, .faq-list details, .about-visual, .credentials-row, .hero-stats'
  );
  toReveal.forEach(el => el.classList.add('reveal'));
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  toReveal.forEach(el => io.observe(el));

  // ---- Hero animated particle network ----
  const canvas = document.getElementById('heroCanvas');
  if (canvas && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const ctx = canvas.getContext('2d');
    let w, h, dpr, nodes = [], raf;
    const CONFIG = {
      density: 0.00008, // nodes per pixel
      maxLinkDist: 140,
      speed: 0.25,
      nodeColor: 'rgba(34, 211, 238, 0.65)',
      lineColor: (a) => `rgba(34, 211, 238, ${a})`,
    };

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth = canvas.offsetWidth;
      h = canvas.clientHeight = canvas.offsetHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.max(30, Math.min(110, Math.floor(w * h * CONFIG.density)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * CONFIG.speed,
        vy: (Math.random() - 0.5) * CONFIG.speed,
        r: Math.random() * 1.2 + 0.4,
      }));
    }

    function frame() {
      ctx.clearRect(0, 0, w, h);
      // step
      for (const n of nodes) {
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
      }
      // links
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < CONFIG.maxLinkDist * CONFIG.maxLinkDist) {
            const d = Math.sqrt(d2);
            const alpha = (1 - d / CONFIG.maxLinkDist) * 0.25;
            ctx.strokeStyle = CONFIG.lineColor(alpha);
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      // nodes
      ctx.fillStyle = CONFIG.nodeColor;
      for (const n of nodes) {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(frame);
    }

    let ro;
    const start = () => {
      resize();
      cancelAnimationFrame(raf);
      frame();
    };

    start();
    ro = new ResizeObserver(() => { cancelAnimationFrame(raf); start(); });
    ro.observe(canvas);

    // Pause when hero is off-screen (perf)
    const hero = canvas.closest('.hero');
    if (hero) {
      const vis = new IntersectionObserver(([e]) => {
        if (e.isIntersecting) frame();
        else cancelAnimationFrame(raf);
      }, { threshold: 0 });
      vis.observe(hero);
    }
  }
})();

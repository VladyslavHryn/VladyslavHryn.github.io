/* ============================================================
   Vladyslav Hryn — Portfolio · interactions
   ============================================================ */
(function () {
  'use strict';

  /* ---- Kyiv clock (the board is "on shift") ---- */
  const clock = document.getElementById('clock');
  if (clock) {
    const tick = () => {
      try {
        clock.textContent = new Intl.DateTimeFormat('en-GB', {
          hour: '2-digit', minute: '2-digit',
          timeZone: 'Europe/Kyiv', hour12: false
        }).format(new Date()) + ' Kyiv';
      } catch (_) {
        clock.textContent = new Date().toTimeString().slice(0, 5);
      }
    };
    tick();
    setInterval(tick, 15000);
  }

  /* ---- Mobile menu ---- */
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.querySelector('.topbar__nav');
  if (menuToggle && nav) {
    const close = () => { nav.classList.remove('is-open'); menuToggle.setAttribute('aria-expanded', 'false'); };
    menuToggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', close));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  }

  /* ---- Topbar hairline on scroll ---- */
  const topbar = document.getElementById('topbar');
  const onScroll = () => { if (topbar) topbar.classList.toggle('is-stuck', window.scrollY > 8); };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---- Scroll reveal ---- */
  const items = document.querySelectorAll('.section, .docket, .mini');
  items.forEach((el) => el.classList.add('reveal'));

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
    items.forEach((el) => io.observe(el));

    // Safety net: never leave content hidden if the observer never fires.
    setTimeout(() => items.forEach((el) => el.classList.add('is-in')), 2500);
  } else {
    items.forEach((el) => el.classList.add('is-in'));
  }

  /* ---- Footer year ---- */
  const y = document.getElementById('year');
  if (y) y.textContent = String(new Date().getFullYear());
})();

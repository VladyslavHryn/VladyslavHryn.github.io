(function () {
  'use strict';
  const $ = (s) => document.querySelector(s);
  const all = (s) => document.querySelectorAll(s);

  // Language: Ukrainian or English.
  const lang = $('#lang');
  function setLang(code) {
    document.documentElement.lang = code;
    lang.textContent = code === 'uk' ? 'EN' : 'UA';
    try { localStorage.setItem('lang', code); } catch (_) {}
  }
  let saved;
  try { saved = localStorage.getItem('lang'); } catch (_) {}
  setLang(saved === 'uk' || saved === 'en' ? saved : (/^(uk|ru)/.test(navigator.language) ? 'uk' : 'en'));
  lang.addEventListener('click', () => setLang(document.documentElement.lang === 'uk' ? 'en' : 'uk'));

  function tabs(root, attr, apply) {
    const buttons = all(root + ' button');
    buttons.forEach((b) => b.addEventListener('click', () => {
      buttons.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      apply(b.dataset[attr]);
    }));
  }
  tabs('#filters', 'filter', (f) => all('.work').forEach((w) => { w.hidden = f !== 'all' && w.dataset.cat !== f; }));

  // Screenshot viewer.
  const viewer = $('#viewer');
  const image = viewer.querySelector('img');
  const steps = viewer.querySelectorAll('[data-step]');
  let shots = [], at = 0;
  const show = (n) => { at = (n + shots.length) % shots.length; image.src = shots[at]; };
  all('[data-shots]').forEach((b) => b.addEventListener('click', () => {
    shots = b.dataset.shots.split(',');
    image.alt = b.querySelector('img').alt;
    steps.forEach((s) => { s.hidden = shots.length < 2; });
    show(0);
    viewer.showModal();
  }));
  steps.forEach((s) => s.addEventListener('click', () => show(at + Number(s.dataset.step))));
  viewer.querySelector('[data-close]').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', (e) => { if (e.target === viewer) viewer.close(); });

  const clock = () => {
    $('#clock').textContent = 'UA / ' + new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Kyiv' }).format(new Date());
  };
  clock();
  setInterval(clock, 15000);

  // Hero animation: folded blue ribbons.
  const canvas = $('#waves');
  const button = $('#pause');
  const ctx = canvas.getContext('2d');
  let w, h, time = 0, frame = 0, visible = true;
  let paused = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function draw() {
    ctx.fillStyle = '#050b2e';
    ctx.fillRect(0, 0, w, h);
    const count = 34;
    for (let i = 0; i < count; i++) {
      const p = i / count;
      const x = p * w * 1.3 - w * 0.15;
      const sway = Math.sin(time + p * 6) * w * 0.08;
      const grad = ctx.createLinearGradient(x, 0, x + w * 0.12, h);
      grad.addColorStop(0, 'rgba(47,98,255,0)');
      grad.addColorStop(0.5, `rgba(${40 + 90 * p | 0},${90 + 90 * p | 0},255,${0.28 + 0.2 * Math.sin(time * 1.3 + i * 0.5)})`);
      grad.addColorStop(1, 'rgba(10,20,90,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(x, -10);
      ctx.bezierCurveTo(x + sway + w * 0.2, h * 0.35, x - sway - w * 0.1, h * 0.65, x + sway, h + 10);
      ctx.lineTo(x + sway + w * 0.05, h + 10);
      ctx.bezierCurveTo(x - sway - w * 0.04, h * 0.65, x + sway + w * 0.26, h * 0.35, x + w * 0.02, -10);
      ctx.fill();
    }
  }
  function loop() {
    frame = 0;
    if (paused || !visible) return;
    time += 0.008;
    draw();
    frame = requestAnimationFrame(loop);
  }
  const start = () => { if (!frame) frame = requestAnimationFrame(loop); };
  function resize() {
    const r = Math.min(devicePixelRatio || 1, 2);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = w * r; canvas.height = h * r;
    ctx.setTransform(r, 0, 0, r, 0, 0);
    draw();
  }
  const label = () => { button.textContent = paused ? '▶' : '❚❚'; };
  button.addEventListener('click', () => { paused = !paused; label(); start(); });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; start(); }).observe(canvas);
  addEventListener('resize', resize);
  label();
  resize();
  start();
})();

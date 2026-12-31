// Hero animation: imaginary city streets with trips glowing over them.
(function () {
  'use strict';
  const canvas = document.getElementById('map');
  const button = document.getElementById('pause');
  const ctx = canvas.getContext('2d');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const STEP = 46;
  let w, h, cols, rows, nodes, trips, frame = 0, paused = still, visible = true;

  const rand = (n) => Math.floor(Math.random() * n);

  function route() {
    let x = rand(cols), y = rand(rows);
    const tx = rand(cols), ty = rand(rows);
    const points = [nodes[y][x]];
    while (x !== tx || y !== ty) {
      if (x !== tx && (y === ty || Math.random() < 0.5)) x += Math.sign(tx - x);
      else y += Math.sign(ty - y);
      points.push(nodes[y][x]);
    }
    return { points, at: 0, speed: 0.06 + Math.random() * 0.07 };
  }

  function resize() {
    const ratio = Math.min(devicePixelRatio || 1, 2);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = w * ratio; canvas.height = h * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    cols = Math.ceil(w / STEP) + 2; rows = Math.ceil(h / STEP) + 2;
    nodes = Array.from({ length: rows }, (_, y) => Array.from({ length: cols }, (_, x) => [
      (x - 0.5) * STEP + (Math.random() - 0.5) * 20 + (y - rows / 2) * 9,
      (y - 0.5) * STEP + (Math.random() - 0.5) * 20 - (x - cols / 2) * 3,
    ]));
    trips = Array.from({ length: Math.max(5, Math.round(w / 140)) }, () => {
      const t = route(); t.at = Math.random() * t.points.length; return t;
    });
    draw();
  }

  function line(points) {
    ctx.beginPath();
    points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.stroke();
  }

  function draw() {
    ctx.fillStyle = '#101115';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#262830'; ctx.lineWidth = 1;
    nodes.forEach(line);
    for (let x = 0; x < cols; x++) line(nodes.map((row) => row[x]));
    ctx.lineCap = ctx.lineJoin = 'round';
    trips.forEach((t) => {
      const end = Math.min(t.at, t.points.length - 1);
      const i = Math.floor(end), f = end - i;
      const path = t.points.slice(0, i + 1);
      const a = t.points[i], b = t.points[i + 1] || a;
      const head = [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
      path.push(head);
      const fade = Math.max(0, 1 - Math.max(0, t.at - t.points.length) / 6);
      ctx.strokeStyle = `rgba(240,164,23,${0.16 * fade})`; ctx.lineWidth = 11; line(path);
      ctx.strokeStyle = `rgba(255,190,70,${0.85 * fade})`; ctx.lineWidth = 2.5; line(path);
      ctx.fillStyle = `rgba(255,236,190,${fade})`;
      ctx.beginPath(); ctx.arc(head[0], head[1], 3.5, 0, Math.PI * 2); ctx.fill();
    });
  }

  function loop() {
    frame = 0;
    if (paused || !visible) return;
    trips.forEach((t, i) => {
      t.at += t.speed;
      if (t.at > t.points.length + 6) trips[i] = route();
    });
    draw();
    frame = requestAnimationFrame(loop);
  }
  const start = () => { if (!frame) frame = requestAnimationFrame(loop); };

  button.textContent = paused ? 'Play' : 'Pause';
  button.addEventListener('click', () => {
    paused = !paused;
    button.textContent = paused ? 'Play' : 'Pause';
    start();
  });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; start(); }).observe(canvas);
  let timer;
  addEventListener('resize', () => { clearTimeout(timer); timer = setTimeout(resize, 150); });
  resize();
  start();
})();

// Full-size screenshots.
(function () {
  'use strict';
  const viewer = document.getElementById('viewer');
  const image = viewer.querySelector('img');
  const steps = viewer.querySelectorAll('[data-step]');
  let shots = [], at = 0;

  function show(n) {
    at = (n + shots.length) % shots.length;
    image.src = shots[at];
  }
  function open(button) {
    shots = button.dataset.shots.split(',');
    image.alt = button.querySelector('img').alt;
    steps.forEach((b) => { b.hidden = shots.length < 2; });
    show(0);
    viewer.showModal();
  }
  document.querySelectorAll('[data-shots]').forEach((b) => b.addEventListener('click', () => open(b)));
  document.querySelectorAll('[data-open]').forEach((b) =>
    b.addEventListener('click', () => open(b.closest('.card').querySelector('[data-shots]'))));
  steps.forEach((b) => b.addEventListener('click', () => show(at + Number(b.dataset.step))));
  viewer.querySelector('[data-close]').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', (e) => { if (e.target === viewer) viewer.close(); });
  viewer.addEventListener('keydown', (e) => {
    if (shots.length > 1 && e.key === 'ArrowRight') show(at + 1);
    if (shots.length > 1 && e.key === 'ArrowLeft') show(at - 1);
  });
})();

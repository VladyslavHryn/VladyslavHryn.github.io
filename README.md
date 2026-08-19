# Vladyslav Hryn — Portfolio

A single-page portfolio built around one idea: every product I ship turns
operational chaos into something that runs — so the site itself is a **dispatch
board**, and each project is a work-order "docket" with a real status, a stack,
and a live screenshot of the running product.

Design: control-room aesthetic — near-black ground, a single amber signal colour
(pulled from Trailback / FieldFlow), IBM Plex Sans/Mono for the engineering voice
and Archivo Black for the display headlines.

Pure HTML, CSS and vanilla JS. **No framework, no build step for the site itself.**

## Files

| Path | Purpose |
|------|---------|
| `index.html` | Content and structure |
| `styles.css` | All styling · responsive · reduced-motion aware |
| `script.js` | Kyiv clock, mobile menu, scroll reveal |
| `assets/*.jpg` | Optimized live screenshots (all < 95 KB) |

`node_modules/`, `package.json` and `_opt.js`-style scripts are **only** for
regenerating screenshots (see below) — the deployed site needs just the files above.

## Run locally

Open `index.html` directly, or serve over http (recommended):

```bash
npx serve .
```

## The dockets

- **FF-01 · FieldFlow** — <https://tryfieldflow.tech/> · live SaaS
- **TB-02 · Trailback** — [live demo](https://trailback.hrynvladyslav07.workers.dev/) · [source](https://github.com/VladyslavHryn/Trailback)
- **JH-03 · JobHunter UA** — [live demo](https://jobhunter-frontend-fki6.onrender.com/) · [source](https://github.com/VladyslavHryn/JobHunter-UA)
- **IX-04 · Drone Tax Admin** — team build, Int20H · [source](https://github.com/KyrRt1n/Int20H_OverFlow)
- **BF-05 · Bellman-Ford Analysis** — [source](https://github.com/VladyslavHryn/BellmanFordAnalysis)

Contact: [LinkedIn](https://www.linkedin.com/in/vladyslavhryn25/) · [GitHub](https://github.com/VladyslavHryn)

> **Note on IX-04:** the Heroku demo link is currently down (the free dyno sleeps /
> was removed), so that docket links to source only. If you redeploy it, add a
> screenshot to `assets/` and a live link in `index.html`.

## Regenerating the screenshots

The three screenshots were captured from the live products with headless Chrome and
compressed with [`sharp`](https://sharp.pixelplumbing.com/). To refresh them:

```bash
# 1. capture (headless Chrome) — example for one product:
#    chrome --headless=new --window-size=1440,900 \
#      --screenshot=assets/shots/fieldflow.png https://tryfieldflow.tech/
# 2. optimize:
npm install
node - <<'JS'
const sharp = require('sharp');
sharp('assets/shots/fieldflow.png')
  .resize({ width: 1600, withoutEnlargement: true })
  .jpeg({ quality: 82, mozjpeg: true, progressive: true })
  .toFile('assets/fieldflow.jpg');
JS
```

## Deploy

### GitHub Pages (recommended)

1. Create a repo named **`VladyslavHryn.github.io`** (publishes at the root domain).
2. Push:
   ```bash
   git init
   git add .
   git commit -m "Portfolio — The Board"
   git branch -M main
   git remote add origin https://github.com/VladyslavHryn/VladyslavHryn.github.io.git
   git push -u origin main
   ```
   (`node_modules/` is git-ignored.)
3. **Settings → Pages → Deploy from a branch → `main` / root.**
4. Live at `https://vladyslavhryn.github.io/`.

### Vercel / Netlify

Drag-and-drop the folder at [vercel.com/new](https://vercel.com/new) or
[app.netlify.com/drop](https://app.netlify.com/drop). Static site, no config.

## Editing

- **Add a docket** — copy an `<article class="docket">` block in `index.html`
  (or a `.mini` for the smaller ones) and give it the next `XX-06` id.
- **Colours / type** — the `:root` token block at the top of `styles.css`; the one
  signal colour is `--amber`.
- **Before publishing** — update `og:url` in `index.html` if your final URL differs,
  and add an `og-image.png` if you want rich link previews in messengers.

## Quality floor

Responsive to mobile, keyboard-focus visible, `prefers-reduced-motion` respected,
semantic landmarks, lazy-loaded images with explicit dimensions.

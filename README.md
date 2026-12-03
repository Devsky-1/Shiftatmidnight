# Shift At Midnight - Website Upload Package

Scraped from https://shiftatmidnight.cc/ and adapted as a standalone website package.

## Contents
- `index.html` — site shell + Unity WebGL game modal (auto-start flow)
- `app.js` — Unity loader controller (mobile rotate → start → game)
- `styles.css` — smooth glassmorphism UI + mobile enhancements
- `Build/` — Unity WebGL build (~137 MB): loader.js, framework.js, .data, .wasm
- `.htaccess` — Apache headers (COOP/COEP required by Unity WebGL)
- `netlify.toml` — Netlify hosting config
- `vercel.json` — Vercel hosting config

## How to upload as a website

### Option 1: Apache / cPanel / Shared Hosting
1. Upload ALL files (including `Build/` folder and `.htaccess`) to your `public_html` folder.
2. Make sure `.htaccess` is uploaded (it sets the COOP/COEP headers Unity WebGL requires).
3. Visit `https://yourdomain.com/index.html`
4. On mobile: rotate to landscape → tap **START GAME**

### Option 2: Netlify (drag & drop)
1. Go to https://app.netlify.com/drop
2. Drag the entire `shiftatmidnight` folder onto the drop zone.
3. Your site is live. `netlify.toml` already sets the required headers.

### Option 3: Vercel
1. Connect your GitHub repo or use `vercel` CLI.
2. `vercel.json` already sets COOP/COEP headers.
3. Visit your deployed URL.

### Option 4: GitHub Pages
1. Push all files to a repository.
2. Enable GitHub Pages in repo settings.
3. Note: GitHub Pages does NOT support custom headers, so Unity WebGL threads may be disabled on some browsers. The game will still load but may have reduced performance.

## Important
- **Do NOT open `index.html` via `file://`** — Unity WebGL fetch/XHR requests are blocked and SharedArrayBuffer requires secure headers. It must be served over HTTP/HTTPS.
- This is the **free solo WebGL teaser** (not the full 3-player Steam co-op).
- Controls: WASD move, Shift run, Space jump, Mouse look, Left-click interact, `F` flashlight, `ESC` unlock cursor/settings. On mobile: virtual joystick + action buttons.

## File sizes
- `ShiftAtMidnightPort.data` — 103 MB
- `ShiftAtMidnightPort.wasm` — 33 MB
- `ShiftAtMidnightPort.framework.js` — 401 KB
- `ShiftAtMidnightPort.loader.js` — 13 KB
- **Total — ~137 MB**

## Source
Original site: https://shiftatmidnight.cc/
Official Steam: https://store.steampowered.com/app/3722330/Shift_At_Midnight/

# Personal website — Dilnaz Ruslanova (TSIS #01)
Static, three-language (Kazakh / Russian / English) personal site. No build step, no external requests, no cookies.

## Features
- One template; **only the background changes** per language (RU: night sky with stars, KK: steppe, mountains and a horse, EN: pink flower field). Text colours are constant.
- Language switcher on every screen, URL `?lang=kk|ru|en`, choice remembered in the browser.
- Responsive (desktop/mobile), keyboard accessible, skip link, alt text, reduced-motion support.

## Run locally
    python3 -m http.server 8000     # then open http://localhost:8000
## Test
    node tests/i18n.test.js
## Deploy
- GitHub Pages: Settings → Pages → Deploy from branch `main` / root.
- InfinityFree: upload all files into `htdocs/` (File Manager or FTP) and use the https:// URL.

## Structure
index.html (markup) · style.css · app.js (language, scenery) · translations.js (ALL text, 3 languages) · photo.jpg (your photo) · AGENTS.md · tests/

## License
Own work, MIT (see LICENSE). No third-party libraries, fonts or images; scenery is hand-written SVG.

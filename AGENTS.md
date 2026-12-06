# AGENTS.md
## Project
Personal website of Ruslanova Dilnaz, KBTU student (TSIS #01). Static site: HTML, CSS, vanilla JS. Languages: Kazakh (kk), Russian (ru), English (en). One template; only the BACKGROUND changes per language (ru: night sky, kk: steppe with horse, en: flower field). Text colours stay constant.
## Structure
- index.html: semantic markup + inline SVG scenery; no hard-coded visible text (uses data-i18n / data-i18n-aria / data-i18n-alt)
- translations.js: ALL text for ru/kk/en and CONTACT (email, GitHub)
- app.js: language switching, theme (data-theme on <html>), list rendering, scenery generation, mobile menu, photo fallback
- style.css: constant text colours in :root, per-theme scene visibility, responsive layout
- photo.jpg: the author's photo, shown in a round frame
## Rules
- Any new text must be added to all three languages with identical keys.
- No frameworks, CDNs, external requests, analytics or secrets. Fonts: system fonts only.
- Never publish phone, address, grades or documents. Certificates: titles only.
- Keep html lang, data-theme, <title> and meta description in sync with the language.
- Accessibility: alt/aria labels, visible focus, keyboard navigation, reduced-motion support.
- Do not change text colours per theme.
## Commands
- Run: `python3 -m http.server 8000` then open http://localhost:8000
- Test: `node tests/i18n.test.js` (must print no FAIL)
## Acceptance criteria
FR-01..FR-08 and NFR-01..NFR-06 from the report; user stories US-01..US-06 with AC-01..AC-12.

# Zoe Thompson — Semantic, Mobile-First Portfolio

A static four-page HTML, CSS, and JavaScript portfolio for GitHub Pages or another static host. It uses original portfolio screenshots and Zoe's art and follows an exhibition-style visual direction without copying another museum's branding.

## Publish to GitHub Pages

Upload **the contents of this folder**, including `index.html`, `styles.css`, `script.js`, and `images/`, to the publishing root of the GitHub repository. Set **Settings → Pages → Deploy from a branch → main → /(root)** if not already configured. Back up an existing site before replacing files. No build step or npm installation is required.

For local testing, open `index.html` or run `python3 -m http.server 8000` inside this folder, then visit `http://localhost:8000/`.

## Content

- `index.html` — gallery-style homepage, selected case studies, coding experiments, and artwork filtering/lightbox.
- `smilehome.html` — testimonial redesign and React/TypeScript implementation.
- `digital-gardens.html` — exhibition and capstone web-leadership case study.
- `podium.html` — dual-role mobile UX concept and Figma embed preview.
- `styles.css` — **mobile-first stylesheet**. Base rules target narrow screens; enhancements use `@media (min-width: 640px)`, `900px`, and `1280px`.
- `script.js` — progressive enhancement for accessible site navigation, scroll progress, gallery filtering, native dialog image viewer, and reduced-motion compatibility.
- `images/` — local sourced project/art images.

## Semantic and accessibility details

- One `<main>` and one `<h1>` per page, landmark `<header>`, `<nav>`, `<section>`, and `<footer>` elements; named sections use `aria-labelledby`.
- Primary navigation and a separately labeled, initially hidden expanded navigation with `aria-expanded` and keyboard Escape/focus handling.
- A native `<dialog>` image viewer with close, previous/next, keyboard arrows, focus management, and alt text.
- Gallery filters expose their state via `aria-pressed` and announce the count through a status region.
- Skip link, visible focus indication, descriptive alternative text, explicit image dimensions, flexible media, and reduced-motion styles.
- The mobile layout uses single-column defaults, progressively moving to two/three columns at larger widths.

## Validation performed

- Valid JavaScript syntax checked with Node.js.
- CSS parsed with no syntax errors; breakpoint queries are mobile-first (`min-width`).
- All relative links and image/file references checked against packaged files.
- Headless Chromium tested at **320px, 390px, 768px and 1440px** across all four pages: no horizontal document overflow.
- Open/close interactions tested in Chromium for expanded navigation and image dialog (including Escape).

## Before publishing

1. Replace the placeholder contact/About destination with your preferred professional email/LinkedIn when ready.
2. Review case-study claims and captions for accuracy; add a PDF résumé if wanted.
3. For Podium, replace the Figma *design-view* embed with the URL from **Present → Share** if you want visitors to navigate the interactive prototype.
4. Test on your own phone and a real screen reader; an automated check is not a full WCAG accessibility audit.
5. Consider converting the large art and long exhibition screenshots into responsive WebP derivatives to further improve loading speed.


## SmileHome integration (December 2026)
`smilehome.html` is now the interactive SmileHome case study; its styles and scripts are isolated in `smilehome-case-study.css` and `smilehome-case-study.js`. The home page already links to `smilehome.html`. PR numbers are intentionally omitted pending employer permission. The interactive examples are fictional.

# Bakbergen Ryskulov: personal site

A plain static site: four HTML pages, one stylesheet, one small script, one portrait. No framework
and no build step. The only thing loaded from another host is the pair of web fonts (Inter and
JetBrains Mono, from Google Fonts); without them the pages fall back to system fonts.

```
index.html          about: introduction, selected work, writing and talks, selected preprints, background
work.html           public work, one section per area, with the upstream issue list
writing.html        public technical posts
publications.html   preprints with benchmark tables and BibTeX, then talks ("Preprints" in the navigation)
assets/css/main.css   colours, type and layout (about 9 KB)
assets/js/main.js     Dark/Light switch and [Copy] for BibTeX (about 1.6 KB)
assets/images/        portrait.webp, favicon.svg, og-card.svg, og-card.png
robots.txt  sitemap.xml  .nojekyll
```

## Preview

Open `index.html` in a browser, or serve the folder:

```bash
cd website
python3 -m http.server 8000    # then open http://localhost:8000
```

`[Copy]` uses the clipboard API, which browsers allow on `http://localhost` and `https://` only.

## Design rules

- White by default, with a quiet dark theme. The `Dark` / `Light` link in the navigation switches
  the theme and remembers the choice in `localStorage`. A one-line script in each page's `<head>`
  applies a saved choice before the first paint. With JavaScript off the site is light and the
  switch is hidden.
- Colours are CSS variables at the top of `main.css`: `:root` holds the light values,
  `[data-theme="dark"]` the dark ones. One blue for links; no other accent colour.
- Inter for headings and text. The monospace (JetBrains Mono) is only for dates, arXiv IDs and
  BibTeX.
- One 840 px column. Each section starts with a heading on a full-width 1 px rule; inside a
  section, entries are plain rows with a narrow column of dates and labels on the left. Rules are
  kept for the header, the footer, section headings and table rows, so a rule always means "a new
  section starts here".
- No boxes of figures, no card grids, no pills, no shadows, no gradients. The only rounded corners
  are the portrait and the BibTeX block.
- External links carry `↗`, links inside the site carry `→`.

## Content rules

- Public information only. Every number and link comes from a public page (arXiv, Hugging Face,
  GitHub, multiversecomputing.com). Nothing internal, no customer names, no phone number, and no
  downloadable documents.
- Shared work is described as shared work, with co-authors named as they appear on the public page.

## Editing

- The navigation and footer are repeated in each page. A change to them goes into all four files;
  `aria-current="page"` marks the current page's link. The order is About, Work, Writing, Preprints.
  The Preprints page keeps the file name `publications.html` so that existing links stay valid.
- The home page introduction describes the work and does not mention papers. Preprints are listed
  below Writing, as titles with links only; abstracts, tables and BibTeX live on the Preprints page.
- Anchors are stable: `publications.html#qah-2026`, `#kd-2026`, `#energy-2025`, and
  `work.html#model-factory`, `#distillation`, `#hypernova`, `#ash`, `#upstream`.
- The portrait is `assets/images/portrait.webp` (200×200, shown at 176×176). To replace it, keep
  the file name and use a square image of at least 352×352 so it stays sharp on dense screens.
- `og-card.png` is a 1200×630 export of `og-card.svg` (social sites do not accept SVG previews).
  After editing the SVG, export it again at that size.
- To serve the fonts from this site instead of Google Fonts, put the `.woff2` files in
  `assets/fonts/`, declare them in `main.css`, and remove the three font `<link>` lines from the
  `<head>` of each page.

## Deploy to GitHub Pages

1. Create a public repository named `bryskulov.github.io` under the `bryskulov` account.
2. Put the contents of this folder at the repository root and push to `main`.
3. In the repository: Settings → Pages → Source "Deploy from a branch" → `main` / `/ (root)`.

If the site will live at another address, replace `https://bryskulov.github.io/` in the `<head>` of
the four pages (canonical, `og:url`, `og:image`, and the JSON-LD block on the home page), in
`robots.txt` and in `sitemap.xml`.

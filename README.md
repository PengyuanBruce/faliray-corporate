# Faliray — corporate website

Marketing site for **Falilai (Shenzhen) Container Modular Building Technology Co., Ltd.** (store brand `Faliray`), built to carry B2B inquiries and brand trust: an interactive factory-campus hero, the full Alibaba.com product catalogue, capability facts, and a one-screen RFQ flow.

Live catalogue source: <https://faliray.en.alibaba.com/index.html>

## Stack

- React 18 + Vite 5, `react-router-dom` (BrowserRouter), `lucide-react`
- Plain CSS with design tokens in `src/styles.css` (no Tailwind)

## Commands

```bash
npm install
npm run dev      # local dev server
npm run build    # production build → dist/
npm run preview  # serve the production build
```

## Structure

```
src/
├── App.jsx                    routes: / · /products · /about · 404
├── content/{en,zh}.js         all bilingual copy (EN default, 中文 switch)
├── context/LanguageContext.jsx
├── data/
│   ├── catalog.json           1,261 store listings (lazy-loaded on /products)
│   └── categories.json        category counts + lead image for the home grid
├── components/
│   ├── home/                  hero campus, stats, category grid, capability,
│   │                          quote form, industry notes, testimonials
│   ├── layout/                utility bar, sticky header, footer
│   └── products/ProductTile.jsx
└── pages/                     Home · Products · About · NotFound
public/assets/images/          local WebP imagery + placeholder
DESIGN.md                      the design system the UI is built from
ASSETS.md                      image manifest and sources
```

## Catalogue

`src/data/catalog.json` mirrors the Alibaba.com store: 1,261 unique listings across 12 categories, each holding product id, title, detail URL, CDN image base, price and MOQ. It is imported dynamically, so only the `/products` route downloads it.

- Every tile links to its live `alibaba.com/product-detail/...` page (`target="_blank"`).
- Thumbnails use the store's own CDN images (`*_300x300.jpg`); a failed load falls back to `public/assets/images/placeholder.svg`.
- Prices and MOQ are reproduced as published on the store and can change without notice.
- To refresh the catalogue, re-generate `catalog.json` and `categories.json` from the store listing pages.

## Notes on content

- No phone number, email or street address is invented: sales contact routes to the store's Alibaba inquiry page until real details are supplied.
- Buyer feedback, industry notes and the opening design copy are editorial placeholders for the client to replace with verified material.
- Product and factory photographs in `public/assets/images/` are AI concept visuals; the catalogue uses the store's real product photos.

## Deployment

Live site: <https://pengyuanbruce.github.io/faliray-corporate/>

GitHub Pages serves the gh-pages branch (built output only). To redeploy:

```powershell
$env:VITE_BASE = "/faliray-corporate/"
npm run build
# copy dist/ to the gh-pages branch root, duplicate index.html as 404.html, add .nojekyll
```

VITE_BASE mounts the app under the repository sub-path; local 
pm run dev still serves from /.

Because this is a client-side SPA on Pages, deep links such as /products render correctly through 404.html but respond with HTTP 404. Hosting with rewrite support (Accio site hosting, Netlify, Vercel) removes that limitation.

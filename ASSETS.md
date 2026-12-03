# Image Manifest

Build request: Falilai / Faliray corporate website (react-vite).
Generated count for this build: **8** (ceiling for this request: 8). Additional approval: none requested.
All generated files are AI concept imagery of modular building products and a factory campus; they do not depict verified Falilai facilities, products or people.

| # | File (runtime path) | Source | Intended usage | Status |
|---|---|---|---|---|
| 1 | `/assets/images/campus-hero.webp` | imageGenerate (2048×1152 → WebP q84) | Home hero interactive campus stage; About page closing band | ready |
| 2 | `/assets/images/product-flatpack.webp` | imageGenerate (1600×1200 → WebP) | Product series card 01, Products catalog | ready |
| 3 | `/assets/images/product-detachable-office.webp` | imageGenerate (1600×1200 → WebP) | Product series card 02, Products catalog | ready |
| 4 | `/assets/images/product-expandable-home.webp` | imageGenerate (1600×1200 → WebP) | Product series card 03, Products catalog | ready |
| 5 | `/assets/images/project-site-camp.webp` | imageGenerate (1600×1200 → WebP) | Product series card 04, news card | ready |
| 6 | `/assets/images/product-sanitary-pod.webp` | imageGenerate (1600×1200 → WebP) | Product series card 05, Products catalog | ready |
| 7 | `/assets/images/factory-steel-line.webp` | imageGenerate (2048×1376 → WebP) | Capability section image, About chapter image | ready |
| 8 | `/assets/images/factory-loadout-yard.webp` | imageGenerate (2048×1376 → WebP) | News card, About factory band | ready |
| — | `/assets/images/placeholder.svg` | placeholder (base template) | Fallback only; not referenced by rendered pages | unused fallback |

## Generation prompts (summary)

1. Campus hero — aerial three-quarter architectural render of a modular container factory campus: sawtooth steel hall left, white panel hall centre, pre-assembly yard with gantry cranes and module rows right, central spine road with shuttle carts and trucks, cool overcast light, royal-blue machinery accents, calm upper third for headline overlay.
2. Flat pack house — 20ft single-storey white sandwich-panel unit, three-quarter front view, concrete apron, neutral studio-outdoor grade.
3. Detachable office — two-storey stacked container office with external steel stair, three-quarter view.
4. Expandable home — 20ft expandable module with slide-out, full-height glazing, timber deck.
5. Site camp — two rows of container dormitories along a covered walkway with canteen corner unit.
6. Sanitary pod — single portable toilet/shower pod, stainless door, product photography.
7. Factory steel line — interior production line with welded galvanised floor frames, panel racks, one distant worker.
8. Load-out yard — blue-hour pre-assembly yard with modules on a gantry crane over a flatbed.

PNG originals are retained outside the runtime tree in the workspace `media-output/` folder; only WebP files ship.

## Post-verification note

All eight referenced WebP files exist, are non-empty and decode correctly. No unused generated image, no placeholder in rendered pages.

## Live catalogue assets (external, store-owned)

The /products catalogue mirrors every listing on the client's own Alibaba.com store (https://faliray.en.alibaba.com/productlist.html, 1,261 unique product ids captured 2026-12-03).

- **Manifest of records:** src/data/catalog.json (loaded lazily — only the catalogue route downloads it). Each record holds product id, title, Alibaba detail URL, CDN image base, price, MOQ and group.
- **Images:** the store's own product photography on Alibaba's CDN, source mode xternal, used as \{imageBase}_300x300.jpg\ thumbnails. They are the client's own listings, not third-party stock. Every tile falls back to /assets/images/placeholder.svg if a CDN image fails.
- **Links:** every tile opens its live product page on https://www.alibaba.com/product-detail/... in a new tab; the site never re-hosts or reprices the listing.
- Generated images (the eight AI concept visuals above) remain local and are used for series storytelling, capability and news sections — not for the catalogue.

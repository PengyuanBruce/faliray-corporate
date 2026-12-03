---
version: alpha
name: "Faliray Architectural Blue"
description: "Design system for the Falilai / Faliray container and modular building corporate site. Palette sampled from the rendered Alibaba storefront (dominant #185CCB, active navigation #0448B7, technical cyan #00C8D7) and reinterpreted as an architectural, engineering-drawing brand system."
colors:
  primary: "#185CCB"
  primary-hover: "#134FB2"
  primary-active: "#0448B7"
  primary-tint: "#EDF3FC"
  primary-veil: "rgba(24, 92, 203, 0.16)"
  accent-cyan: "#00B8CC"
  accent-brass: "#C49A4A"
  ink: "#101722"
  ink-soft: "#2C3543"
  body: "#3C4654"
  muted: "#5C6673"
  hairline: "#DCE2EA"
  grid: "#E8EDF4"
  surface: "#FFFFFF"
  surface-mist: "#F4F6F9"
  navy: "#0B1B33"
  navy-raised: "#152945"
  on-primary: "#FFFFFF"
  on-navy: "#FFFFFF"
  on-navy-muted: "#A9B6C8"
  success: "#1E7A4C"
  error: "#B3261E"
  focus: "#185CCB"
  focus-ring: "rgba(24, 92, 203, 0.28)"
  scrim-strong: "rgba(8, 19, 38, 0.78)"
  scrim-soft: "rgba(8, 19, 38, 0.28)"
typography:
  display-2xl:
    fontFamily: Archivo
    fontSize: 96px
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: -0.035em
  display-xl:
    fontFamily: Archivo
    fontSize: 72px
    fontWeight: 700
    lineHeight: 0.96
    letterSpacing: -0.03em
  display-lg:
    fontFamily: Archivo
    fontSize: 56px
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: -0.025em
  headline-lg:
    fontFamily: Archivo
    fontSize: 36px
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Archivo
    fontSize: 28px
    fontWeight: 600
    lineHeight: 1.18
    letterSpacing: -0.015em
  headline-sm:
    fontFamily: Archivo
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.26
    letterSpacing: -0.01em
  stat-xl:
    fontFamily: Archivo
    fontSize: 80px
    fontWeight: 700
    lineHeight: 0.9
    letterSpacing: -0.03em
    fontFeature: '"tnum" 1, "lnum" 1'
  stat-md:
    fontFamily: Archivo
    fontSize: 56px
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: -0.025em
    fontFeature: '"tnum" 1, "lnum" 1'
  quote:
    fontFamily: Archivo
    fontSize: 24px
    fontWeight: 400
    lineHeight: 1.42
    letterSpacing: -0.012em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.65
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.65
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.6
  nav-link:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: 0.01em
  button:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: 0.02em
  label-mono:
    fontFamily: IBM Plex Mono
    fontSize: 11px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: 0.14em
  caption-mono:
    fontFamily: IBM Plex Mono
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0.04em
spacing:
  "0": 0px
  "1": 4px
  "2": 8px
  "3": 12px
  "4": 16px
  "5": 24px
  "6": 32px
  "7": 40px
  "8": 48px
  "9": 64px
  "10": 80px
  "11": 96px
  "12": 120px
  "13": 160px
  container: 1280px
  container-narrow: 1040px
  gutter: 24px
  gutter-mobile: 16px
  margin-desktop: 80px
  margin-tablet: 40px
  margin-mobile: 20px
  section-desktop: 120px
  section-tablet: 96px
  section-mobile: 72px
  nav-height: 72px
  nav-height-compact: 64px
  utility-height: 40px
  control-height: 48px
  touch-target: 44px
  max-prose: 720px
  card-padding: 24px
  panel-padding: 32px
rounded:
  none: 0px
  xs: 2px
  sm: 4px
  md: 8px
  full: 9999px
components:
  utility-bar:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.on-navy}"
    typography: "{typography.caption-mono}"
    height: "{spacing.utility-height}"
  nav-bar:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.nav-link}"
    height: "{spacing.nav-height}"
  nav-cta:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.xs}"
    padding: 14px
    height: "{spacing.control-height}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.xs}"
    padding: 14px
    height: "{spacing.control-height}"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.on-primary}"
  button-primary-active:
    backgroundColor: "{colors.primary-active}"
    textColor: "{colors.on-primary}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.xs}"
    padding: 14px
    height: "{spacing.control-height}"
  input-field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.xs}"
    padding: 14px
    height: "{spacing.control-height}"
  form-panel:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xs}"
    padding: "{spacing.panel-padding}"
  marker:
    backgroundColor: "{colors.primary}"
    rounded: "{rounded.full}"
    size: 14px
  marker-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xs}"
    padding: 20px
    width: 320px
  stat-figure:
    textColor: "{colors.on-primary}"
    typography: "{typography.stat-xl}"
  product-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xs}"
    padding: "{spacing.card-padding}"
  news-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xs}"
    padding: "{spacing.card-padding}"
  testimonial-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xs}"
    padding: "{spacing.panel-padding}"
  drawer:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    width: 100%
  footer:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.on-navy}"
    typography: "{typography.body-sm}"
    padding: 80px
---

# Faliray Architectural Blue — Design System

## Overview

This is the visual system for Falilai / Faliray, a container and modular building manufacturer selling to distributors, contractors, project buyers and camp operators. The site must read as an **architectural practice that happens to manufacture at scale** — not as a marketplace storefront and not as generic industrial-corporate stock.

The governing idea is **engineered calm**: a draftsman's paper plane, a precise 12-column grid, hairline rules, mono annotation labels, and one saturated royal blue that is used like a signal flag. The color and mood are taken from the rendered Alibaba storefront: its full-bleed royal-blue field (`#185CCB` sampled from the store banner and navigation), its deeper active blue (`#0448B7`), a bright technical cyan seen on the steel-frame banner, and cool, neutral, daylight photography of real container structures. Everything else — layout, page structure, marketplace chrome, price chips, badges, search bars — is deliberately discarded.

The emotional register is confidence without noise: large, tightly tracked grotesque headlines; generous negative space; thin structural lines; restrained motion (a slow campus shuttle, a pulsing production-zone marker, a 2px hover lift). Blue is loud only where action is required. Blueprint-like detail is decoration that carries information: zone numbers, dimensions, captions, indices.

Chinese localization uses the same grid and type scale. Nothing in the system may depend on a fixed-width text box, because Chinese strings run shorter horizontally but taller; all labels wrap, all heights are minimums.

## Colors

The palette is a two-temperature system: **cool blue signal** against **neutral paper and ink**.

- **Primary — Royal Signal Blue `#185CCB`:** sampled as the dominant pixel of the store's hero collage and identical to the store navigation field. Used for the quote CTA, interactive links, marker cores, focus rings, the stats band, and annotation accents. White on it measures ~6.1:1, so white labels are safe at 11px. It is never used for long body text and never stacked directly beside cyan.
- **Primary hover / active — `#134FB2` / `#0448B7`:** the active value is taken from the store's selected navigation tab. Hover darkens one step; pressed darkens two steps and drops 1px. No glow.
- **Primary tint — `#EDF3FC`:** the quote-form surround, active chips, and quiet callouts. Text on tint is always `ink` or `body`, never `primary`.
- **Technical cyan — `#00B8CC`:** sampled from the store's steel-frame banner accent. Reserved for non-text technical signals: hotspot rings, the animated shuttle route, legend ticks, active filter underlines. It fails contrast as small text on white, so it never carries words.
- **Brass — `#C49A4A`:** a trace of the store's gold "15 years" treatment, reduced to a luxury of one hairline per view — the eyebrow rule on the hero, the divider on the years stat, or a single underline in the About narrative. Never a fill, never a button, never more than ~2% of the screen.
- **Ink `#101722` / Body `#3C4654` / Muted `#5C6673`:** display type is near-black with a cool cast; body copy is a softer slate; muted is for captions and metadata only. All three clear 4.5:1 on white and on `surface-mist`.
- **Hairline `#DCE2EA`, grid `#E8EDF4`:** 1px rules, table borders, input outlines and drafting grid. Never darker than the muted text.
- **Navy `#0B1B33` / Navy raised `#152945`:** footer, utility bar, hero scrim base, and the floating marker card's shadow color. Never pure black.
- **On-navy muted `#A9B6C8`:** secondary footer and utility-bar text; 8.4:1 on navy.
- **Semantic:** `success #1E7A4C`, `error #B3261E` — used only on form validation and submission confirmation, always paired with an icon and text, never color alone.

**Proportion:** roughly 60% paper/mist, 25% ink and photography, 12% primary, and under 3% cyan + brass combined. A screen with two solid blue blocks competing is wrong; the quote CTA must win.

**Contrast rules:** normal text ≥ 4.5:1, large display ≥ 3:1. On `primary`, use only full-strength white for small labels — translucent white fails. On navy, muted text uses `on-navy-muted`, not opacity. Images never carry essential text without a scrim.

## Typography

Three families, each with one job:

- **Archivo (display / headlines / figures).** A strong grotesque with an industrial skeleton. Headlines use 600–800 weight with negative tracking (`-0.02em` to `-0.035em`) at large sizes, so they read as built mass rather than editorial elegance. Hero copy uses `display-2xl`; section headers use `display-lg` or `headline-lg`. No italics, no underlined display type.
- **Inter (body / UI / form).** Crisp neutral sans for paragraphs, nav links, buttons and form text. Body line length caps at `max-prose` (720px). Body is never below 14px; 16px is the default.
- **IBM Plex Mono (technical annotation).** Used uppercase at 11px with `0.14em` tracking for section indices, zone labels, image captions, field labels, dates and spec-table keys. It is the "drawing sheet" voice: always short, never a paragraph.

**Hierarchy rules.** One `display-2xl` per view (the hero). Section headings step down to `display-lg` (56/72px). Card titles use `headline-sm`; never bold a paragraph to create hierarchy — use scale, space, or a hairline instead. Limit each screen to three type sizes above 20px.

**Numerals.** Stats and spec figures use `stat-xl` / `stat-md` with tabular lining figures so values align across the band. Units (`m²`, `+`, `%`) sit at 0.42× the figure size, baseline-aligned, in mono, so `200,000 m²` reads as a measured quantity.

**Annotation pattern.** A section header is a mono index (`01 / PRODUCTION`), a 24px hairline, then the display headline. Keep the index and hairline on one line; let the headline wrap independently.

**Chinese.** Font stack: `Archivo, "Noto Sans SC", "PingFang SC", sans-serif` for display and `Inter, "Noto Sans SC", "PingFang SC", sans-serif` for body. Chinese never receives negative tracking or 0.14em label tracking — set CJK letter-spacing to `0` and CJK line-height to 1.5 body / 1.15 display. Allow headlines to run to three lines on mobile; never clip or ellipsize a translated heading. Because Chinese glyphs are wider per character, quote buttons and tabs use `min-width` + horizontal padding, never fixed widths. Do not switch the mono face for Chinese labels; set Chinese labels in Inter at 12px with 0.02em tracking so they do not look like broken code.

## Layout

**Grid.** A 12-column grid inside a `1280px` container, 24px gutters, and 80px outer margins at the 1440 reference. At 1024 the container goes fluid with 40px margins; at ≤768 margins are 24px; at 390 they are 20px with 16px gutters. The grid is visible only as a 1px `grid` overlay in texture zones, never as a page-wide cage.

**Rhythm.** Sections are separated by `section-desktop` (120px) top and bottom, with a hairline rule spanning the container at each boundary. On mobile the rhythm compresses to 72px. Headline-to-body spacing is 16–24px; body-to-action 32px. Cards share `card-padding` (24px) and never use more than one inner spacing value.

**Home composition, top to bottom.**
1. **Utility bar** (40px, navy): phone at left in mono, response-hours microcopy centered or beside it, language switch right. It scrolls away and does not stick.
2. **Sticky nav** (72px, white, hairline bottom): wordmark left, four text links center-left, the solid blue **Get a Quote** CTA at far right with 32px of breathing room. On scroll it condenses to 64px with a hairline shadow. The CTA is the only filled blue element in the bar and the loudest object on the row.
3. **Hero** — a full-bleed isometric campus render, 88vh with `min-height: 720px`, cropped with `object-fit: cover`. Layering: render → vertical scrim (`scrim-soft` at top, `scrim-strong` at bottom, `scrim-strong` mid-band behind the headline) → radial vignette 60% at the edges. Headline is centered in the upper-middle third, max 1000px wide, with a mono eyebrow above (brass 24px rule + label) and one supporting line plus a primary CTA below. Markers sit at fixed percentage positions on the render; a legend strip in the bottom-left explains the pulsing dot; a small mono "scroll" cue sits bottom-center. Keep the headline clear of all markers by reserving the central 45% band.
4. **Stats band** — full-bleed `primary`, four equal columns separated by `1px rgba(255,255,255,0.24)` vertical rules, `stat-xl` figures with `label-mono` captions beneath. On mobile it becomes a 2×2 grid with the same rules; figures step to 44px.
5. **Product series** — mist background, 3-up card grid (4:3 image, 16px index+category mono line, `headline-sm` title, one-line spec, arrow link). Introduction block sits left-aligned above the grid with generous empty right side.
6. **Capability / manufacturing** — asymmetric 5/7 split on white. Left: sticky heading + short paragraph + text link. Right: a spec table of production facts with 1px row rules, mono keys and Archivo values; below it a full-width captioned factory image with corner ticks.
7. **Quote form** — `primary-tint` full-bleed band. 5/7 split: left is the heading, a single promise line, three reassurance items each with a cyan tick, and the phone/WhatsApp fallback; right is a white form panel, 32px padding, sharp 2px corners. One screen at 1440: two-column field rows (name/company, country/email, phone/product, quantity/message), message full width, submit full width of the panel. Panel width is fluid, not fixed.
8. **Industry news** — three editorial cards on white, each with a 16:10 image, mono date + category separated by a slash, `headline-sm` title, and a hairline footer with a read link.
9. **Testimonials** — three quotes on a mist band, large `quote` size, brass 24px opening rule, mono country/role attribution. A radial dot-matrix block occupies the band's left edge behind the section eyebrow, fading out.
10. **Footer** — navy, four columns (brand + one-line positioning, product links, company links, contact + language), hairline dividers, legal row with mono microcopy. No social icons unless supplied.

**Inner routes.** `/products` and `/about` open with the same utility bar and nav, followed by a compact page-header band (mist, `display-lg` title, mono breadcrumb with `/` separators, hairline bottom, 80px vertical padding). Products continues into a filter row of sharp 2px chips (active = primary fill, white text) and a 3-up catalog grid using the product card. About uses a numbered narrative: a 5/7 split per chapter, a spec table of company facts, a factory image band, and a closing quote band into the footer. Both routes reuse section rhythm and footer exactly.

**Hero and campus responsive behavior.** Never shrink the render to fit: crop it. Desktop uses a 16:7 crop centered at 50%/42%. Tablet crops tighter at 1.15× scale. At 390 the render is scaled 1.35× with `transform-origin: 58% 40%`, the vignette strengthens to 78%, and the headline sets at 44px with 12px side padding. The supporting line is limited to two short lines; the secondary paragraph is hidden below 480px. Markers keep a 44×44 tap area even though the visible dot is 12–14px; on tap, the zone card opens as an anchored sheet at the bottom of the hero (full width, 2px top corners, scrim behind), closable by the same marker, a close button, or Esc. A "Zone index" list of five rows with 44px rows sits directly below the hero on mobile as the keyboard/reader equivalent; on desktop that list is replaced by the legend strip.

**Breakpoints.** 1280 (container max reached), 1024 (nav links tighten, grids 2-up), 768 (nav collapses to drawer, hero 72vh, stats 2×2), 480 (single column, hero headline 44px, form stacks, cards full width). No horizontal scrolling at any width, including with Chinese copy.

## Elevation & Depth

Depth comes from **layered planes and scrims**, not floating cards. The page is a stack of flat paper surfaces separated by 1px hairlines, with photography inset as a window.

- **Plane 0:** `surface` / `surface-mist` page background.
- **Plane 1:** white panels (form panel, cards) defined by a `hairline` border; no shadow at rest.
- **Plane 2:** hovered cards — 2px lift plus `0 16px 40px rgba(11, 27, 51, 0.10)`.
- **Plane 3:** the hero marker card — `0 24px 64px rgba(6, 18, 38, 0.28)` with a 1px `hairline` border, over a 28% navy veil that dims the render beneath it.
- **Plane 4:** mobile drawer and modal scrim — `rgba(8, 19, 38, 0.62)` full-screen veil, drawer on white with `0 -24px 60px rgba(6, 18, 38, 0.22)`.

Scrims are gradients, not flat overlays: `linear-gradient(180deg, rgba(8,19,38,0.30) 0%, rgba(8,19,38,0.52) 46%, rgba(8,19,38,0.82) 100%)` plus a radial vignette `radial-gradient(ellipse at 50% 42%, transparent 34%, rgba(6,16,34,0.62) 100%)`. The headline sits inside the darkest band; contrast of white on that composite must stay ≥ 4.5:1 — verify against the brightest area of the render, not the average.

Buttons do not use elevation; they use color. Inputs do not float; focus is a ring. The only persistent soft shadow in the system is the sticky nav's `0 1px 0 #DCE2EA, 0 8px 24px rgba(11,27,51,0.06)` once scrolled.

## Shapes

The shape language is **architectural sharpness**: 2px corners (`rounded.xs`) on buttons, inputs, panels, cards and image frames. Images and full-bleed bands are square (`rounded.none`). Only two things are round: hotspot markers, legend dots and the pulse rings (`full`), plus the circular arrow affordance where a card needs one.

Structural motifs:
- **1px hairlines** everywhere a border would be heavier; never 2px except focus and active underlines.
- **Corner ticks** — 8px L-shaped 1px lines at the top-left and bottom-right of featured image frames and the form panel, offset 8px outside the corner. One tick pair per component, never all four corners.
- **A 5px square** in `primary` or `accent-cyan` before mono labels, functioning as a drafting bullet.
- **45° chamfer** on the active filter chip's trailing edge is acceptable as a single signature detail; do not chamfer buttons.
- No pills for CTAs, no fully rounded cards, no blob shapes. The form select keeps a sharp 2px frame with a 1px chevron.

## Components

### Utility bar
Navy, 40px, 12px mono. Phone link in white with a 16px outline phone icon; response-hours microcopy in `on-navy-muted`; language switch at the far right: `EN` and `中文` as two 44px-tall hit areas separated by a `1px rgba(255,255,255,0.18)` divider. Active language is white with a 2px `accent-cyan` underline; inactive is `on-navy-muted` and whitens on hover. Never use flags.

### Sticky navigation
White, 72px (64px condensed), hairline bottom. Logo/wordmark is text or a supplied asset, 24px cap height, left-aligned to the container. Links at 14px/500 with 32px gaps; hover shows a 1px `primary` underline growing from the left over 180ms; the current page uses a 2px `primary` underline with no color change. **Get a Quote**: `button-primary` at 48px height, 24px horizontal padding, `rounded.xs`, uppercase optional but keep tracking ≤ 0.04em. Hover `#134FB2`, active `#0448B7` with 1px translate, focus-visible a 2px `primary` ring offset 3px. Disabled: `surface-mist` fill with `muted` text.

### Mobile navigation
At ≤768 the links collapse into a 44×44 hamburger with a 2px line weight. Drawer: full-screen white, 24px padding, nav links at `headline-md` with mono indices and hairline separators, language switch and phone repeated at the bottom, quote CTA full-width 52px. Open/close 240ms with a 12px slide and fade; focus is trapped; the trigger has `aria-expanded`; Esc and the scrim close it. Body scroll locks while open.

### Hero hotspot marker and zone card
Marker: 14px `primary` disc with a 2px white ring and a 26px soft `rgba(24,92,203,0.18)` halo, inside a 44×44 transparent hit box. A 28px `accent-cyan` ring pulses outward (scale 1→2.2, opacity 0.5→0, 2.6s ease-out, staggered by index 180ms) and pauses while hovered/focused. Hover/focus: disc scales to 1.15, halo to 40px; the card appears after 120ms, not instantly. Keyboard: markers are real buttons with visible index numbers (01–05); Enter/Space toggles the card, arrow keys move between markers, Esc closes.

Zone card: 320px (max `calc(100vw - 40px)`), white, 1px hairline, 20px padding, corner ticks. Anatomy: mono zone number + cyan tick, `headline-sm` zone name, 2-line `body-sm` description, and a hairline footer with a "View products" text link. Position above the marker by default (16px offset), flip below when within 24px of the hero top, clamp horizontally to the container. One card open at a time. Shadow per Elevation plane 3.

Legend strip: bottom-left of the hero, a horizontal row of mono labels with 6px dots, on a `rgba(8,19,38,0.55)` bar with 1px white-alpha top border; collapses below 768 into the Zone index list.

### Stats band
Full-bleed `primary`, 96px vertical padding (64 mobile). Four columns with vertical hairlines; each figure is `stat-xl` in white, label `label-mono` white, 12px gap, optional 16px `accent-cyan` rule above the figure. Figures count up once on first view over 900ms with a 120ms stagger and `tabular-nums`; with reduced motion they appear immediately, already final. No card containers, no icons, no shadows.

### Buttons
- **Primary:** `#185CCB` fill, white 14px/600 text, 48px height, 24px horizontal padding, 2px radius. Hover `#134FB2` 180ms; active `#0448B7` + 1px down; focus 2px ring `#185CCB` at 3px offset; disabled mist fill + muted text; loading keeps width, swaps label for a 16px white spinner and sets `aria-busy`.
- **Secondary:** transparent fill, 1px `ink` border, ink text; hover fills `ink` with white text; used for "Explore products."
- **Ghost / text link:** ink text with a 1px bottom rule that animates to `primary`; arrow glyph shifts 4px on hover. Used for card links and "View all."
- Minimum target 44×44 in every variant; icon-only buttons are 44×44 with a 20px icon and an accessible label.

### Quote form
Panel: white, 1px hairline, 32px padding, 2px radius, corner ticks; label column and field share a 4px gap. Field labels are `label-mono` in `ink-soft` with a `primary` asterisk for required. Inputs are 48px, 1px `hairline` border, 2px radius, 14px padding, `body-md`, placeholder `muted`. Hover border `#C3CCD8`; focus border `primary` + 3px `focus-ring`; filled state keeps the label visible (never floating-label-only). Error: 1px `error` border, 12px error text below with an icon, `aria-invalid`, and a summary at panel top on submit. Success replaces the panel body with a confirmation block (check icon, one sentence, reference number in mono) while preserving panel dimensions. Select: native element styled with a 2px frame and 1px chevron; 44px minimum option height. Textarea: 120px min, vertical resize allowed. All fields stack at ≤768; the two-column desktop arrangement depends on available width, never on fixed pixel widths, so Chinese labels cannot clip.

### Product series card
Image 4:3, `object-fit: cover`, 1px `grid` frame; mono index `01` and category on one line, 24px below the image start; `headline-sm` title; one line of `body-sm`; hairline footer with link. Hover: image scales 1.03 over 400ms, the frame border becomes `primary`, the title underline appears, and the arrow moves 4px. Focus-visible mirrors hover plus a 2px ring inside the card edge. No rounded image corners, no overlay gradients except a bottom 0→24% navy scrim when a label sits on the image.

### News card
3-up, white, hairline top rule (no full border). Date and category in `caption-mono` separated by `/`, `headline-sm` title clamped to 3 lines, 16:10 image above with caption ticks. Hover lifts 2px with elevation plane 2 and turns the top rule `primary`. Entire card is a link with one focus ring; the inner "Read" is not a separate tab stop.

### Testimonial
No avatar photos. A 24px brass rule, `quote` type, then a hairline and attribution: buyer role in `body-sm` ink, country in `caption-mono` muted. Three columns with 32px gaps and vertical hairlines; at mobile they become a snap-scroll row with 16px gutters and visible page ticks (not dots-only).

### Footer
Navy, 80px top / 32px bottom padding. Brand column with wordmark, one-line positioning and language switch; three link columns at `body-sm` with `on-navy-muted` links that turn white and gain a 1px cyan underline on hover; contact details in `caption-mono`. A 1px `rgba(255,255,255,0.14)` rule above the legal row; legal text 11px mono `on-navy-muted`. Inputs, if any, use the navy variant: transparent fill, 1px rgba border, white text, cyan focus ring.

### Texture: radial dot matrix
`background-image: radial-gradient(circle at 1px 1px, rgba(24,92,203,0.18) 1px, transparent 0); background-size: 16px 16px;` masked with `linear-gradient(90deg, #000 0%, transparent 65%)` (or vertical equivalent). Use only as an edge band up to 320px tall behind section eyebrows, in the quote band corner, or behind the testimonial band's left edge. Never full-page, never behind body copy, never on the hero render.

### Motion
Durations: 120ms micro (marker halo), 180ms hover, 240ms panel/drawer, 320ms image scale, 400ms reveal. Easing `cubic-bezier(0.2, 0.6, 0.2, 1)` for UI and `cubic-bezier(0.16, 1, 0.3, 1)` for reveals. Content reveals once: 12px rise + fade, 60ms stagger, max 4 items. The campus shuttle animates 48s linear loops along road paths with 0.85 opacity; the pulse rings loop 2.6s. Under `prefers-reduced-motion: reduce`, stop shuttle, pulse and counters; keep all cards and states reachable without motion.

## Do's and Don'ts

- Do let the hero render breathe under a real scrim; do not place type on the brightest part of the image.
- Do keep exactly one filled blue primary action per viewport; the nav CTA is that action on every route.
- Do use 1px hairlines, mono indices and 8px corner ticks to create architectural character.
- Do keep every interactive target at least 44×44 CSS px, including markers, chips, language toggles and icon buttons.
- Do maintain ≥ 4.5:1 contrast for normal text and ≥ 3:1 for large display text in both color themes.
- Do verify CJK layouts with longer Chinese labels; use min-width and padding rather than fixed widths, and remove letter-spacing on Chinese.
- Do crop the campus render on small screens and offer a tap-based zone index; never shrink the render until the headline dominates it.
- Don't reproduce Alibaba store chrome: no search bar, cart, price chips, supplier badges, star ratings, chat bubbles or marketplace cards.
- Don't copy the store's logo, banner artwork or product photography; use owned or supplied Falilai imagery in a cool neutral grade.
- Don't add gradients to text, drop shadows to buttons, glassmorphism, pill-shaped CTAs, or more than one soft shadow per screen.
- Don't use cyan or brass for small text on white, and don't use translucent white for labels on blue.
- Don't introduce certifications, client logos, awards, testimonials, addresses or statistics beyond those supplied with the project.
- Don't use stock lifestyle photography, warm golden-hour filters or people-focused hero images; the subject is structure, steel, panel lines and campus scale.
- Don't animate more than one looping element in view, and always honor reduced-motion preferences.

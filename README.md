# Treeline Supply

A premium ski-equipment landing page with a dark alpine technical-gear theme.
Built with **React + TypeScript + Vite + Tailwind CSS**, using local JPG frame
sequences for scroll-driven motion.

## Sections

1. **Hero Ski Descent** — full-screen scroll-scrubbed sequence of 203 JPG frames
   (`/assets/hero-ski-descent`) with a sticky stage, dark vignette/frost overlays,
   Anton headline, scroll prompt, and a cyan→sunset vertical progress rail.
2. **Gear Jump Scroll** — a second scroll-scrubbed sequence of 232 JPG frames
   (`/assets/gear-jump-sequence`) where four gear cards slide into focus as the
   skier approaches the lip, with a lime bottom progress bar.
3. **Field Lookbook** — a 3-column grid of square product images
   (`/assets/product-cards`) with thin caption bars that keep the products visible.
4. **CTA / Final** — a glass panel over the dotted technical background with
   pill CTA buttons and footer links.

## Design system

- **Fonts:** Anton (headings/logo/nav/product names), IBM Plex Mono (body &
  technical metadata), Instrument Serif (italic accents).
- **Colors:** deep graphite/navy background, ice/powder white text, lime
  (`--color-gear`) and pale cyan (`--color-signal`) accents.
- **Texture:** subtle dotted radial-gradient layer over dark sections (not over
  product imagery).

## Assets

All runtime images are served from local `/assets/...` paths under `public/`.
No GitHub raw, CloudFront, or external CDN URLs are referenced at runtime.

```
public/assets/hero-ski-descent/ezgif-frame-001.jpg … ezgif-frame-203.jpg
public/assets/gear-jump-sequence/ezgif-frame-001.jpg … ezgif-frame-232.jpg
public/assets/product-cards/kore-99-carbon-freeride-skis.png
public/assets/product-cards/stormline-anorak-shell-jacket.png
public/assets/product-cards/polar-vlt-22-ski-goggles.png
```

## Scroll mechanics

Each sequence section is taller than the viewport with a `position: sticky`
child pinned at `top: 0; height: 100vh`. On scroll/resize the active frame is
computed as:

```
start    = section.offsetTop
range    = section.offsetHeight - window.innerHeight
progress = clamp((window.scrollY - start) / range, 0, 1)
frame    = Math.round(progress * (FRAME_COUNT - 1))
```

Frames are preloaded with `new Image()` so scrubbing stays smooth. Scroll and
resize listeners are registered passively and cleaned up on unmount.

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build
npm run preview
```

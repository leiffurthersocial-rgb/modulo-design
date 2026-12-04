# Modulo Design

A live gallery of web design styles. Everything is real, interactive DOM — not video:

- **Styles** — one sample site ("Lumen"), many skins. Switch live, compare side by side, inspect tokens.
- **Showcases** — original sites built from scratch for a single style, each with its own fictional brand.
- **Elements** — a searchable library of live UI pieces with variants and copyable source.

Built for iPad and desktop first (touch + mouse/trackpad are both first-class); phones work too.

## Stack

Next.js 16 (App Router, Cache Components, TypeScript strict) · Tailwind CSS 4 · Motion · Shiki · Fuse.js ·
Vercel Analytics + Speed Insights.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

| Script                 | What it does                                            |
| ---------------------- | ------------------------------------------------------- |
| `npm run dev`          | Dev server                                              |
| `npm run build`        | Production build                                        |
| `npm run lint`         | ESLint                                                  |
| `npm run typecheck`    | Generate route types + `tsc --noEmit`                   |
| `npm run check:tokens` | Validate every style's token contract and WCAG contrast |
| `npm run format`       | Prettier                                                |
| `npm run check`        | lint + typecheck + tokens                               |

Requires Node ≥ 22.18 (the token checker runs TypeScript natively).

## How it fits together

```
app/
  (site)/…                 Modulo's own pages (chrome, ⌘K, theme, grid overlay)
  preview/[slug]/          iframe-isolated element render: /preview/<slug>?style=…&variant=…
components/
  shell/                   header, footer, command palette, hotkeys, theme
  preview/                 PreviewFrame (viewports, fullscreen, postMessage bridge)
  elements/<category>/<slug>/index.tsx (+ index.html)   each element
styles/tokens/<slug>.css   one token file per style (+ base.css contract)
lib/registry/              styles.ts · elements.ts · showcases.ts · element-loaders.ts
lib/tokens/parse.ts        token parser + WCAG contrast (shared by pages and CI)
scripts/check-tokens.mts   CI check for the token contract
```

### Styles = tokens + rules

Every style sets the same `--s-*` custom properties under `[data-style="<slug>"]` (colour, type,
radius, shadow, space, motion, effect — see `styles/tokens/base.css`). Anything inside an element
with `data-style` reads only these, so changing the attribute re-skins it instantly. Structural
differences live in the registry's `rules` (hero layout, surface treatment, density) and in a small
"rules" block at the end of each token file.

**Add a style:** create `styles/tokens/<slug>.css`, import it in `styles/tokens/index.css`, set the
entry in `lib/registry/styles.ts` to `status: "ready"`. `npm run check:tokens` must pass.

### Elements

**Add an element:** create `components/elements/<category>/<slug>/index.tsx` (default export:
`Demo({ variant })`), optionally `index.html`, add one entry to `lib/registry/elements.ts` and one
loader line to `lib/registry/element-loaders.ts`. The code panel reads these files from disk at build
time, so copied code is always the exact source of the preview.

Definition of done: works with touch and keyboard · reduced-motion fallback · passes contrast ·
real source in code-copy · no real brand names or assets.

### The Lumen sample site

`components/sample-site/` is one fictional brand ("Lumen", adaptive lighting) with a landing page and
a product page, served in isolation at `/preview/site/<home|product>?style=<slug>`. It reads only
style tokens plus the registry's structural `rules`, which a pre-paint script mirrors onto `<html>`
as `data-hero`, `data-surface`, `data-eyebrow` and `data-density`. Generic CSS in `lumen.css` turns
those into layout, so switching style never re-renders React.

### Viewer & compare

`components/viewer/StyleViewer` shows Lumen in one style, or two (side by side or wipe). Style
changes are postMessages, so frames never reload. On `/styles/<slug>` the viewer lives in the
`styles` layout, so the iframe survives navigation between styles. Scroll is synced section by
section (`data-section` anchors) and in-frame navigation is mirrored to the other frame.

### Shareable state

URLs carry state: `/elements/buttons/magnetic-button?style=dark-tech&variant=outline&viewport=tablet`,
`/styles/brutalism?compare=swiss&page=product&mode=wipe`, `/compare?a=swiss&b=glassmorphism`,
`/elements?category=forms&touch=1`.

### Keyboard

`⌘K` / `/` search · `←` `→` switch style · `⇧←` `⇧→` switch the compared style · `C` compare ·
`F` fullscreen · `G` layout grid · `Esc` close compare / fullscreen · `?` shortcuts. Swipe left/right
inside a viewer frame on touch devices.

## Branding rule

Styles may be _inspired by_ real companies but never copy them: no real logos, brand names in sample
content, product photos, proprietary fonts or copied layouts. Fonts are open-licensed (Google Fonts /
Fontsource); imagery is SVG/CSS-generated.

## Deploying

Vercel, with preview deployments per branch. Set `NEXT_PUBLIC_SITE_URL` for canonical URLs/sitemap
(falls back to the Vercel production URL).

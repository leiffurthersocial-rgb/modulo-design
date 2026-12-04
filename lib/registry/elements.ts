import type { ElementCategory, ElementEntry } from "./types"

export type CategoryMeta = {
  slug: ElementCategory
  name: string
  description: string
}

export const categories: CategoryMeta[] = [
  {
    slug: "navigation",
    name: "Navigation",
    description: "Navbars, mega menus, tab bars, sidebars, breadcrumbs.",
  },
  { slug: "heroes", name: "Heroes & headers", description: "Above-the-fold openers." },
  { slug: "buttons", name: "Buttons & links", description: "Hover, press and magnetic effects." },
  { slug: "cards", name: "Cards & bento", description: "Cards, tiles and bento grids." },
  { slug: "pricing", name: "Pricing", description: "Plans, toggles and comparison tables." },
  { slug: "testimonials", name: "Testimonials", description: "Quotes, walls of love and logos." },
  { slug: "features", name: "Feature sections", description: "Grids, lists and alternating rows." },
  {
    slug: "footers",
    name: "Footers",
    description: "Sitemaps, newsletter sign-ups and legal rows.",
  },
  {
    slug: "forms",
    name: "Forms & inputs",
    description: "Toggles, sliders, selects and OTP fields.",
  },
  {
    slug: "overlays",
    name: "Modals & overlays",
    description: "Modals, sheets, popovers and toasts.",
  },
  {
    slug: "loaders",
    name: "Loaders & skeletons",
    description: "Spinners, progress and skeleton states.",
  },
  {
    slug: "text-effects",
    name: "Text effects",
    description: "Split text, scramble, gradient text, marquee.",
  },
  {
    slug: "scroll",
    name: "Scroll animations",
    description: "Parallax, sticky reveal, scroll-linked progress.",
  },
  {
    slug: "backgrounds",
    name: "Backgrounds",
    description: "Mesh gradients, noise, grids, aurora, particles.",
  },
  {
    slug: "cursors",
    name: "Cursors & pointer",
    description: "Custom cursors and pointer-reactive effects.",
  },
  {
    slug: "galleries",
    name: "Galleries & carousels",
    description: "Image grids, sliders and lightboxes.",
  },
  {
    slug: "data",
    name: "Tables, charts & stats",
    description: "Data tables, charts and stat blocks.",
  },
  {
    slug: "empty-states",
    name: "Empty states & 404s",
    description: "Nothing-here moments done well.",
  },
  {
    slug: "micro-interactions",
    name: "Micro-interactions",
    description: "Small moments of delight.",
  },
]

/**
 * Element registry. Each element lives at
 * `components/elements/<category>/<slug>/index.tsx` (plus optional `index.html`)
 * and is wired into `element-loaders.ts`. The code-copy panel reads those files
 * from disk at build time, so what you copy is exactly what is rendered.
 */
export const elements: ElementEntry[] = [
  {
    slug: "magnetic-button",
    name: "Magnetic button",
    category: "buttons",
    description:
      "A button that leans toward a fine pointer and springs back, with a tactile press on touch. Falls back to a plain press state with reduced motion.",
    tags: ["button", "magnetic", "hover", "press", "spring"],
    styles: "all",
    variants: [
      { id: "solid", name: "Solid" },
      { id: "outline", name: "Outline" },
      { id: "ghost", name: "Ghost" },
    ],
    animated: true,
    complexity: 2,
    touch: true,
    html: true,
    height: 320,
    added: "2026-12-04",
  },
  {
    slug: "toggle-switch",
    name: "Toggle switch",
    category: "forms",
    description:
      'An accessible switch (role="switch") with a springy thumb, 44px hit area and keyboard support. Fully token-driven.',
    tags: ["toggle", "switch", "form", "input", "a11y"],
    styles: "all",
    variants: [
      { id: "default", name: "Default" },
      { id: "labelled", name: "With label" },
      { id: "icons", name: "With icons" },
    ],
    animated: true,
    complexity: 1,
    touch: true,
    html: true,
    height: 280,
    added: "2026-12-04",
  },
  {
    slug: "marquee",
    name: "Marquee",
    category: "text-effects",
    description:
      "An infinite, GPU-only (transform) ticker that pauses on hover, focus or tap, and renders as a static wrapped list with reduced motion.",
    tags: ["marquee", "ticker", "loop", "text", "logos"],
    styles: "all",
    variants: [
      { id: "single", name: "Single row" },
      { id: "dual", name: "Dual, opposing" },
    ],
    animated: true,
    complexity: 2,
    touch: true,
    html: true,
    height: 300,
    added: "2026-12-04",
  },
]

export function getElement(slug: string): ElementEntry | undefined {
  return elements.find((e) => e.slug === slug)
}

export function getCategory(slug: string): CategoryMeta | undefined {
  return categories.find((c) => c.slug === slug)
}

/** Path (relative to repo root) of an element's React source. */
export function elementSourcePath(el: Pick<ElementEntry, "category" | "slug">): string {
  return `components/elements/${el.category}/${el.slug}/index.tsx`
}

export function elementHtmlPath(el: Pick<ElementEntry, "category" | "slug">): string {
  return `components/elements/${el.category}/${el.slug}/index.html`
}

export function elementHref(el: Pick<ElementEntry, "category" | "slug">): string {
  return `/elements/${el.category}/${el.slug}`
}

/** Deterministic "element of the day" for a given UTC date. */
export function elementOfTheDay(date: Date): ElementEntry {
  const day = Math.floor(date.getTime() / 86_400_000)
  return elements[day % elements.length]!
}

/**
 * Shared registry types. Everything Modulo renders — nav, search, grids, sitemap —
 * is generated from typed registries, so adding a style, element or showcase is
 * "one folder + one registry entry".
 *
 * Registries must stay free of component imports so they can be bundled into
 * the client (⌘K search) cheaply. Component loaders live in `*-loaders.ts`.
 */

export type Status = "ready" | "planned"

/** Layout/structure rules a style hands to the Lumen sample site (beyond tokens). */
export type StyleRules = {
  /** Hero composition used by the sample site. */
  hero: "centered" | "split" | "asymmetric" | "editorial" | "terminal"
  /** How surfaces/cards are drawn. */
  surface: "flat" | "bordered" | "elevated" | "glass" | "offset" | "soft"
  /** Typographic voice for section labels / eyebrows. */
  eyebrow: "caps" | "mono" | "italic" | "number"
  /** Default density of grids. */
  density: "airy" | "regular" | "dense"
  /** Whether the style is dark by default (used for chrome contrast around previews). */
  dark: boolean
}

export type StyleTokenGroup = "color" | "type" | "radius" | "shadow" | "space" | "motion" | "effect"

export type StyleEntry = {
  slug: string
  name: string
  /** Short one-liner used on cards and in search. */
  tagline: string
  description: string
  status: Status
  /** Era/origin label, e.g. "1950s Switzerland". */
  era: string
  history: string[]
  traits: string[]
  dos: string[]
  donts: string[]
  similar: string[]
  tags: string[]
  rules: StyleRules
  /** Four representative swatches for posters before the token file is parsed. */
  swatches: [string, string, string, string]
  /** ISO date the style landed in Modulo (for "recently added"). */
  added: string
}

export type ElementCategory =
  | "navigation"
  | "heroes"
  | "buttons"
  | "cards"
  | "pricing"
  | "testimonials"
  | "features"
  | "footers"
  | "forms"
  | "overlays"
  | "loaders"
  | "text-effects"
  | "scroll"
  | "backgrounds"
  | "cursors"
  | "galleries"
  | "data"
  | "empty-states"
  | "micro-interactions"

export type Complexity = 1 | 2 | 3

export type ElementVariant = {
  id: string
  name: string
}

export type ElementEntry = {
  slug: string
  name: string
  category: ElementCategory
  description: string
  tags: string[]
  /** Style slugs this element is tuned for, or "all" if it is fully token-driven. */
  styles: string[] | "all"
  variants: ElementVariant[]
  animated: boolean
  complexity: Complexity
  /** Works with touch input (no hover-only behaviour). */
  touch: boolean
  /** Has a plain HTML/CSS version at `components/elements/<category>/<slug>/index.html`. */
  html: boolean
  /** Suggested preview height in px for the iframe frame. */
  height: number
  added: string
}

export type ShowcaseEntry = {
  slug: string
  name: string
  /** The fictional brand this showcase is built for. */
  brand: string
  style: string
  description: string
  status: Status
  tags: string[]
  palette: [string, string, string]
  added: string
}

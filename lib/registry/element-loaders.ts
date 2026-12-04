import type { ComponentType } from "react"

export type ElementDemoProps = { variant?: string }
type Loader = () => Promise<{ default: ComponentType<ElementDemoProps> }>

/**
 * Lazy component loaders keyed by element slug. Kept apart from `elements.ts` so
 * search and grids never pull element code into their bundles.
 */
export const elementLoaders: Record<string, Loader> = {
  "magnetic-button": () => import("@/components/elements/buttons/magnetic-button"),
  "toggle-switch": () => import("@/components/elements/forms/toggle-switch"),
  marquee: () => import("@/components/elements/text-effects/marquee"),
}

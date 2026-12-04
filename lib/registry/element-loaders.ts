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
  navbar: () => import("@/components/elements/navigation/navbar"),
  "tab-bar": () => import("@/components/elements/navigation/tab-bar"),
  breadcrumbs: () => import("@/components/elements/navigation/breadcrumbs"),
  sidebar: () => import("@/components/elements/navigation/sidebar"),
  "hero-split": () => import("@/components/elements/heroes/hero-split"),
  "shine-button": () => import("@/components/elements/buttons/shine-button"),
  "ripple-button": () => import("@/components/elements/buttons/ripple-button"),
  "animated-link": () => import("@/components/elements/buttons/animated-link"),
  "tilt-card": () => import("@/components/elements/cards/tilt-card"),
  "bento-grid": () => import("@/components/elements/cards/bento-grid"),
  "spotlight-card": () => import("@/components/elements/cards/spotlight-card"),
  "flip-card": () => import("@/components/elements/cards/flip-card"),
  "pricing-tiers": () => import("@/components/elements/pricing/pricing-tiers"),
  "testimonial-carousel": () => import("@/components/elements/testimonials/testimonial-carousel"),
  "feature-grid": () => import("@/components/elements/features/feature-grid"),
  "footer-columns": () => import("@/components/elements/footers/footer-columns"),
  "range-slider": () => import("@/components/elements/forms/range-slider"),
  "otp-input": () => import("@/components/elements/forms/otp-input"),
  "segmented-control": () => import("@/components/elements/forms/segmented-control"),
  "floating-input": () => import("@/components/elements/forms/floating-input"),
  "custom-select": () => import("@/components/elements/forms/custom-select"),
  "modal-dialog": () => import("@/components/elements/overlays/modal-dialog"),
  "bottom-sheet": () => import("@/components/elements/overlays/bottom-sheet"),
  "popover-menu": () => import("@/components/elements/overlays/popover-menu"),
  "toast-stack": () => import("@/components/elements/overlays/toast-stack"),
  spinners: () => import("@/components/elements/loaders/spinners"),
  skeleton: () => import("@/components/elements/loaders/skeleton"),
  "progress-bar": () => import("@/components/elements/loaders/progress-bar"),
  "scramble-text": () => import("@/components/elements/text-effects/scramble-text"),
  "gradient-text": () => import("@/components/elements/text-effects/gradient-text"),
  "split-text": () => import("@/components/elements/text-effects/split-text"),
  "scroll-progress": () => import("@/components/elements/scroll/scroll-progress"),
  "sticky-stack": () => import("@/components/elements/scroll/sticky-stack"),
  "mesh-gradient": () => import("@/components/elements/backgrounds/mesh-gradient"),
  "pattern-grid": () => import("@/components/elements/backgrounds/pattern-grid"),
  "cursor-follower": () => import("@/components/elements/cursors/cursor-follower"),
  "image-carousel": () => import("@/components/elements/galleries/image-carousel"),
  "stat-counter": () => import("@/components/elements/data/stat-counter"),
  "bar-chart": () => import("@/components/elements/data/bar-chart"),
  "empty-state": () => import("@/components/elements/empty-states/empty-state"),
  "like-button": () => import("@/components/elements/micro-interactions/like-button"),
}

/**
 * postMessage protocol between Modulo (parent) and isolated preview iframes.
 * Same-origin only; every message carries `source: "modulo"`.
 */
export type ParentToPreview =
  /** `morph` crossfades colours/radii instead of snapping (home hero). */
  | { source: "modulo"; type: "set-style"; style: string; morph?: boolean }
  | { source: "modulo"; type: "set-variant"; variant: string }
  /** Navigate the sample site to another page (client-side, style preserved). */
  | { source: "modulo"; type: "navigate"; page: string }

export type PreviewToParent =
  | { source: "modulo"; type: "ready"; path: string }
  /** Keys pressed while focus is inside the iframe, forwarded so shortcuts keep working. */
  | { source: "modulo"; type: "key"; key: string; meta: boolean; shift: boolean }
  /** Horizontal swipe detected inside the iframe. */
  | { source: "modulo"; type: "swipe"; dir: 1 | -1 }
  /** The sample site navigated (link click inside the frame). */
  | { source: "modulo"; type: "navigated"; path: string }

export function isModuloMessage<T extends { source: "modulo" }>(data: unknown): data is T {
  return (
    typeof data === "object" && data !== null && (data as { source?: unknown }).source === "modulo"
  )
}

/** Keys the preview forwards to the parent. */
export const FORWARDED_KEYS = ["ArrowLeft", "ArrowRight", "Escape", "c", "f", "k", "g"]

export const SITE_PAGES = [
  { id: "home", label: "Landing" },
  { id: "product", label: "Product" },
] as const

export type SitePage = (typeof SITE_PAGES)[number]["id"]

export function isSitePage(v: string | null | undefined): v is SitePage {
  return SITE_PAGES.some((p) => p.id === v)
}

/** `/preview/site/product` → "product" */
export function pageFromPath(path: string): SitePage | null {
  const m = path.match(/^\/preview\/site\/([a-z-]+)/)
  return m && isSitePage(m[1]) ? m[1] : null
}

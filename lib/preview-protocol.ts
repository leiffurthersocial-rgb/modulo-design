/**
 * postMessage protocol between Modulo (parent) and isolated preview iframes.
 * Same-origin only; every message carries `source: "modulo"`.
 */
export type ParentToPreview =
  | { source: "modulo"; type: "set-style"; style: string }
  | { source: "modulo"; type: "set-variant"; variant: string }

export type PreviewToParent =
  | { source: "modulo"; type: "ready" }
  /** Keys pressed while focus is inside the iframe, forwarded so shortcuts keep working. */
  | { source: "modulo"; type: "key"; key: string; meta: boolean }
  /** Horizontal swipe detected inside the iframe. */
  | { source: "modulo"; type: "swipe"; dir: 1 | -1 }

export function isModuloMessage<T extends { source: "modulo" }>(data: unknown): data is T {
  return (
    typeof data === "object" && data !== null && (data as { source?: unknown }).source === "modulo"
  )
}

/** Keys the preview forwards to the parent. */
export const FORWARDED_KEYS = ["ArrowLeft", "ArrowRight", "Escape", "c", "f", "k", "g"]

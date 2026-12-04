"use client"

import { isSitePage, type SitePage } from "@/lib/preview-protocol"
import { VIEWPORTS, type ViewportId } from "@/components/preview/preview-frame"
import type { CompareMode } from "./style-viewer"

export function parsePage(v: string | null): SitePage {
  return isSitePage(v) ? v : "home"
}
export function parseMode(v: string | null): CompareMode {
  return v === "wipe" ? "wipe" : "split"
}
export function parseViewport(v: string | null): ViewportId {
  return v && v in VIEWPORTS ? (v as ViewportId) : "full"
}

/** Builds a query string, dropping defaults so shared URLs stay short. */
export function viewerQuery(state: {
  compare?: string | null
  a?: string
  b?: string | null
  page: SitePage
  mode: CompareMode
  viewport?: ViewportId
}): string {
  const q = new URLSearchParams()
  if (state.a) q.set("a", state.a)
  if (state.b) q.set("b", state.b)
  if (state.compare) q.set("compare", state.compare)
  if (state.page !== "home") q.set("page", state.page)
  if ((state.compare || state.b) && state.mode !== "split") q.set("mode", state.mode)
  if (state.viewport && state.viewport !== "full" && !state.compare)
    q.set("viewport", state.viewport)
  const s = q.toString()
  return s ? `?${s}` : ""
}

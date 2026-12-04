"use client"

import { useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { isReadyStyle } from "@/lib/registry/styles"
import { StyleViewer, type CompareMode } from "./style-viewer"
import { parseMode, parsePage, parseViewport, viewerQuery } from "./url-state"
import type { SitePage } from "@/lib/preview-protocol"
import type { ViewportId } from "@/components/preview/preview-frame"

/**
 * The live viewer on `/styles/<slug>`. Switching style updates the frame
 * instantly (postMessage) and moves the URL to the new style page; the viewer
 * itself lives in the `styles` layout, so the iframe is never torn down.
 * `?compare=<slug>&page=product&mode=wipe&viewport=tablet` are all shareable.
 */
export function StylePageViewer({ slug }: { slug: string }) {
  const router = useRouter()
  const params = useSearchParams()
  const [a, setA] = useState(slug)
  const [lastSlug, setLastSlug] = useState(slug)
  const [b, setB] = useState<string | null>(() => {
    const c = params.get("compare")
    return isReadyStyle(c) && c !== slug ? c : null
  })
  const [page, setPage] = useState<SitePage>(() => parsePage(params.get("page")))
  const [mode, setMode] = useState<CompareMode>(() => parseMode(params.get("mode")))
  const [viewport, setViewport] = useState<ViewportId>(() => parseViewport(params.get("viewport")))

  // Route changed underneath us (back/forward, links): follow it.
  if (slug !== lastSlug) {
    setLastSlug(slug)
    setA(slug)
    if (b === slug) setB(null)
  }

  const query = viewerQuery({ compare: b, page, mode, viewport })

  // Mirror non-route state into the URL without a navigation.
  useEffect(() => {
    const url = `/styles/${lastSlug}${query}`
    if (url !== window.location.pathname + window.location.search) {
      window.history.replaceState(window.history.state, "", url)
    }
  }, [lastSlug, query])

  return (
    <StyleViewer
      a={a}
      onAChange={(next) => {
        if (next === a) return
        setA(next)
        if (b === next) setB(null)
        router.push(
          `/styles/${next}${viewerQuery({ compare: b === next ? null : b, page, mode, viewport })}`,
          {
            scroll: false,
          },
        )
      }}
      b={b}
      onBChange={setB}
      page={page}
      onPageChange={setPage}
      mode={mode}
      onModeChange={setMode}
      viewport={viewport}
      onViewportChange={setViewport}
    />
  )
}

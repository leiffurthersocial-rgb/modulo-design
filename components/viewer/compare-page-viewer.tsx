"use client"

import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import { DEFAULT_STYLE, cycleStyle, isReadyStyle } from "@/lib/registry/styles"
import { StyleViewer, type CompareMode } from "./style-viewer"
import { parseMode, parsePage, viewerQuery } from "./url-state"
import type { SitePage } from "@/lib/preview-protocol"
import { Icon } from "@/components/ui/icons"

/** `/compare?a=&b=&page=&mode=` — always two styles. */
export function ComparePageViewer() {
  const params = useSearchParams()
  const [a, setA] = useState(() => {
    const v = params.get("a")
    return isReadyStyle(v) ? v : DEFAULT_STYLE
  })
  const [b, setB] = useState(() => {
    const v = params.get("b")
    return isReadyStyle(v) && v !== a ? v : cycleStyle(a, 1)
  })
  const [page, setPage] = useState<SitePage>(() => parsePage(params.get("page")))
  const [mode, setMode] = useState<CompareMode>(() => parseMode(params.get("mode")))

  const query = viewerQuery({ a, b, page, mode })
  useEffect(() => {
    window.history.replaceState(window.history.state, "", `/compare${query}`)
  }, [query])

  return (
    <>
      <StyleViewer
        a={a}
        onAChange={(v) => {
          if (v === b) setB(a)
          setA(v)
        }}
        b={b}
        onBChange={(v) => v && setB(v)}
        page={page}
        onPageChange={setPage}
        mode={mode}
        onModeChange={setMode}
        viewport="full"
        onViewportChange={() => {}}
        closableCompare={false}
        height="min(80vh, 64rem)"
      />
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          className="m-btn"
          onClick={() => {
            setA(b)
            setB(a)
          }}
        >
          <Icon name="refresh" size={16} /> Swap sides
        </button>
        <p className="m-meta m-kbd-hint">
          ← → left style · ⇧← → right style · drag or arrow-key the divider · F fullscreen
        </p>
      </div>
    </>
  )
}

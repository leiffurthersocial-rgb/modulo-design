"use client"

import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react"
import { cn } from "@/lib/cn"

/**
 * An iframe rendered at a real device width (`virtualWidth`) and scaled down to
 * fit its box, so a 1440px desktop layout is truly 1440px wide even on an iPad.
 * `virtualWidth = 0` means "fit": the frame is exactly as wide as its box.
 */
export function ScaledFrame({
  src,
  title,
  virtualWidth = 0,
  interactive = true,
  frameRef,
  onLoad,
  showWidth = false,
  className,
}: {
  src: string
  title: string
  virtualWidth?: number
  interactive?: boolean
  frameRef?: RefObject<HTMLIFrameElement | null>
  /** Fires when the frame document has loaded (more reliable than its "ready" message, which can race hydration). */
  onLoad?: (frame: HTMLIFrameElement) => void
  showWidth?: boolean
  className?: string
}) {
  const boxRef = useRef<HTMLDivElement>(null)
  const ownRef = useRef<HTMLIFrameElement>(null)
  const iframeRef = frameRef ?? ownRef
  const onLoadRef = useRef(onLoad)
  useEffect(() => {
    onLoadRef.current = onLoad
  })

  // The frame may finish loading before hydration, when React can't see `load`.
  useEffect(() => {
    const f = iframeRef.current
    try {
      if (
        f?.contentDocument?.readyState === "complete" &&
        f.contentWindow?.location.pathname !== "blank"
      ) {
        onLoadRef.current?.(f)
      }
    } catch {
      /* cross-origin: not ours */
    }
  }, [iframeRef])
  const [box, setBox] = useState({ w: 0, h: 0 })

  useLayoutEffect(() => {
    const el = boxRef.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => {
      if (e) setBox({ w: e.contentRect.width, h: e.contentRect.height })
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const width = virtualWidth || box.w
  const scale = width > 0 && box.w > 0 ? Math.min(1, box.w / width) : 1

  return (
    <div ref={boxRef} className={cn("relative h-full w-full overflow-hidden", className)}>
      <div
        className="absolute top-0 left-1/2 origin-top"
        style={{
          width: width || "100%",
          height: scale < 1 ? box.h / scale : "100%",
          transform: `translateX(-50%) scale(${scale})`,
        }}
      >
        <iframe
          ref={iframeRef}
          src={src}
          onLoad={(e) => onLoad?.(e.currentTarget)}
          title={title}
          tabIndex={interactive ? undefined : -1}
          className={cn(
            "block h-full w-full border-0 bg-transparent",
            !interactive && "pointer-events-none",
            virtualWidth > 0 && box.w > virtualWidth && "shadow-[0_0_0_1px_var(--m-line-2)]",
          )}
        />
      </div>
      {showWidth && (
        <span className="m-meta pointer-events-none absolute right-3 bottom-2 rounded bg-panel/80 px-1.5 py-0.5 backdrop-blur">
          {Math.round(width)}px{scale < 1 ? ` · ${Math.round(scale * 100)}%` : ""}
        </span>
      )}
    </div>
  )
}

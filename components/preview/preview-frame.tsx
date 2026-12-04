"use client"

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react"
import { Icon, type IconName } from "@/components/ui/icons"
import { cn } from "@/lib/cn"
import { useHotkeys } from "@/lib/hotkeys"
import { isModuloMessage, type ParentToPreview, type PreviewToParent } from "@/lib/preview-protocol"
import { cycleStyle, readyStyles } from "@/lib/registry/styles"

export const VIEWPORTS = {
  phone: { label: "Phone", width: 390, icon: "phone" },
  tablet: { label: "Tablet", width: 820, icon: "tablet" },
  desktop: { label: "Desktop", width: 1440, icon: "desktop" },
  full: { label: "Fit", width: 0, icon: "full" },
} as const satisfies Record<string, { label: string; width: number; icon: IconName }>

export type ViewportId = keyof typeof VIEWPORTS

type Props = {
  /** Preview path without query, e.g. `/preview/marquee`. */
  path: string
  title: string
  style: string
  onStyleChange?: (style: string) => void
  variants?: { id: string; name: string }[]
  variant?: string
  onVariantChange?: (variant: string) => void
  /** Visual height of the stage in px (desktop). */
  height?: number
  initialViewport?: ViewportId
  /** Owns page-level shortcuts (←/→ style, F fullscreen). One per page. */
  hotkeys?: boolean
  /** Mirror style/variant/viewport into the URL so the state is shareable. */
  syncUrl?: boolean
  className?: string
}

export function PreviewFrame({
  path,
  title,
  style,
  onStyleChange,
  variants,
  variant,
  onVariantChange,
  height = 480,
  initialViewport = "full",
  hotkeys = false,
  syncUrl = false,
  className,
}: Props) {
  const shellRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const frameRef = useRef<HTMLIFrameElement>(null)
  const [stageWidth, setStageWidth] = useState(0)
  const [stageHeight, setStageHeight] = useState(height)
  const [viewport, setViewport] = useState<ViewportId>(initialViewport)
  const [presenting, setPresenting] = useState(false)

  // The iframe URL is fixed at mount; later changes travel by postMessage (no reload).
  const [src] = useState(() => {
    const q = new URLSearchParams({ style })
    if (variant) q.set("variant", variant)
    return `${path}?${q}`
  })

  const send = useCallback((msg: ParentToPreview) => {
    frameRef.current?.contentWindow?.postMessage(msg, window.location.origin)
  }, [])

  useEffect(() => send({ source: "modulo", type: "set-style", style }), [style, send])
  useEffect(() => {
    if (variant) send({ source: "modulo", type: "set-variant", variant })
  }, [variant, send])

  // Measure the stage to scale large device widths down to fit (e.g. desktop frame on iPad).
  useLayoutEffect(() => {
    const el = stageRef.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => {
      if (!entry) return
      setStageWidth(entry.contentRect.width)
      setStageHeight(entry.contentRect.height)
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Shareable URL state.
  useEffect(() => {
    if (!syncUrl) return
    const url = new URL(window.location.href)
    url.searchParams.set("style", style)
    if (variant) url.searchParams.set("variant", variant)
    if (viewport !== "full") url.searchParams.set("viewport", viewport)
    else url.searchParams.delete("viewport")
    window.history.replaceState(window.history.state, "", url)
  }, [syncUrl, style, variant, viewport])

  const togglePresent = useCallback(async () => {
    const shell = shellRef.current
    if (!shell) return
    if (document.fullscreenElement) {
      await document.exitFullscreen().catch(() => {})
      return
    }
    if (presenting) {
      setPresenting(false)
      return
    }
    if (shell.requestFullscreen && document.fullscreenEnabled) {
      await shell.requestFullscreen().catch(() => setPresenting(true))
    } else {
      // iPhone Safari has no element fullscreen: fall back to a fixed overlay.
      setPresenting(true)
    }
  }, [presenting])

  useEffect(() => {
    const onChange = () => setPresenting(document.fullscreenElement === shellRef.current)
    document.addEventListener("fullscreenchange", onChange)
    return () => document.removeEventListener("fullscreenchange", onChange)
  }, [])

  const step = useCallback(
    (dir: 1 | -1) => onStyleChange?.(cycleStyle(style, dir)),
    [onStyleChange, style],
  )

  useHotkeys(
    {
      ArrowLeft: () => step(-1),
      ArrowRight: () => step(1),
      f: () => void togglePresent(),
      Escape: () => presenting && !document.fullscreenElement && setPresenting(false),
    },
    hotkeys,
  )

  // Keys and swipes from inside the iframe.
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== window.location.origin || e.source !== frameRef.current?.contentWindow)
        return
      if (!isModuloMessage<PreviewToParent>(e.data)) return
      const msg = e.data
      if (msg.type === "ready") {
        // The frame (re)loaded — make sure it shows the current state.
        send({ source: "modulo", type: "set-style", style })
        if (variant) send({ source: "modulo", type: "set-variant", variant })
      } else if (msg.type === "swipe") {
        step(msg.dir)
      } else if (msg.type === "key" && hotkeys && !msg.meta) {
        if (msg.key === "ArrowLeft") step(-1)
        else if (msg.key === "ArrowRight") step(1)
        else if (msg.key === "f") void togglePresent()
        else if (msg.key === "Escape" && presenting && !document.fullscreenElement)
          setPresenting(false)
      }
    }
    window.addEventListener("message", onMessage)
    return () => window.removeEventListener("message", onMessage)
  }, [send, style, variant, step, hotkeys, togglePresent, presenting])

  const target = VIEWPORTS[viewport].width
  const frameWidth = target === 0 ? stageWidth : target
  const scale = frameWidth > 0 && stageWidth > 0 ? Math.min(1, stageWidth / frameWidth) : 1
  const styleName = readyStyles.find((s) => s.slug === style)?.name ?? style

  return (
    <div
      ref={shellRef}
      className={cn(
        "flex flex-col overflow-hidden rounded-2xl border border-line bg-panel",
        presenting && "m-presenting",
        className,
      )}
    >
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 border-b border-line px-2 py-1.5">
        {onStyleChange && (
          <div className="flex items-center">
            <button
              type="button"
              className="m-icon-btn"
              onClick={() => step(-1)}
              aria-label="Previous style"
            >
              <Icon name="arrowLeft" size={16} />
            </button>
            <label className="relative">
              <span className="sr-only">Style</span>
              <select
                value={style}
                onChange={(e) => onStyleChange(e.target.value)}
                className="m-target h-9 max-w-[11rem] appearance-none truncate rounded-full bg-transparent pr-7 pl-3 text-sm font-medium hover:bg-panel-2 sm:max-w-none"
              >
                {readyStyles.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.name}
                  </option>
                ))}
              </select>
              <Icon
                name="chevronDown"
                size={14}
                className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 text-ink-3"
              />
            </label>
            <button
              type="button"
              className="m-icon-btn"
              onClick={() => step(1)}
              aria-label="Next style"
            >
              <Icon name="arrowRight" size={16} />
            </button>
          </div>
        )}

        {variants && variants.length > 1 && onVariantChange && (
          <div role="group" aria-label="Variant" className="flex flex-wrap gap-1">
            {variants.map((v) => (
              <button
                key={v.id}
                type="button"
                aria-pressed={v.id === variant}
                onClick={() => onVariantChange(v.id)}
                className="m-chip"
              >
                {v.name}
              </button>
            ))}
          </div>
        )}

        <div className="ml-auto flex items-center gap-0.5">
          <div
            role="group"
            aria-label="Viewport"
            className="flex items-center rounded-full bg-panel-2 p-0.5"
          >
            {(Object.keys(VIEWPORTS) as ViewportId[]).map((id) => (
              <button
                key={id}
                type="button"
                aria-pressed={viewport === id}
                onClick={() => setViewport(id)}
                title={`${VIEWPORTS[id].label}${VIEWPORTS[id].width ? ` · ${VIEWPORTS[id].width}px` : ""}`}
                aria-label={`${VIEWPORTS[id].label} viewport`}
                className="m-icon-btn size-8 aria-pressed:bg-panel aria-pressed:text-ink aria-pressed:shadow-sm"
              >
                <Icon name={VIEWPORTS[id].icon} size={16} />
              </button>
            ))}
          </div>
          <a
            href={src}
            target="_blank"
            rel="noopener"
            className="m-icon-btn"
            aria-label="Open preview in a new tab"
            title="Open in new tab"
          >
            <Icon name="external" size={16} />
          </a>
          <button
            type="button"
            className="m-icon-btn"
            onClick={() => void togglePresent()}
            aria-label={presenting ? "Exit fullscreen" : "Fullscreen"}
            title="Fullscreen (F)"
          >
            <Icon name={presenting ? "shrink" : "expand"} size={16} />
          </button>
        </div>
      </div>

      {/* Stage */}
      <div
        ref={stageRef}
        className={cn(
          "relative shrink-0 overflow-hidden bg-panel-2",
          presenting && "flex-1",
          viewport !== "full" && "m-lattice",
        )}
        style={{ height: presenting ? undefined : height }}
      >
        <div
          className="absolute top-0 left-1/2 h-full origin-top transition-[width] duration-200 ease-spring motion-reduce:transition-none"
          style={{
            width: frameWidth || "100%",
            transform: `translateX(-50%) scale(${scale})`,
            height: scale < 1 ? stageHeight / scale : "100%",
          }}
        >
          <iframe
            ref={frameRef}
            src={src}
            title={`${title} — ${styleName}`}
            loading="lazy"
            className={cn(
              "block h-full w-full border-0 bg-transparent",
              viewport !== "full" && "shadow-[0_0_0_1px_var(--m-line-2)]",
            )}
          />
        </div>
        <span className="m-meta pointer-events-none absolute right-3 bottom-2 rounded bg-panel/80 px-1.5 py-0.5 backdrop-blur">
          {Math.round(frameWidth)}px{scale < 1 ? ` · ${Math.round(scale * 100)}%` : ""}
        </span>
      </div>
    </div>
  )
}

"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { Icon } from "@/components/ui/icons"
import { cn } from "@/lib/cn"
import { useHotkeys } from "@/lib/hotkeys"
import {
  SITE_PAGES,
  isModuloMessage,
  pageFromPath,
  type ParentToPreview,
  type PreviewToParent,
  type SitePage,
} from "@/lib/preview-protocol"
import { cycleStyle, getStyle } from "@/lib/registry/styles"
import { VIEWPORTS, type ViewportId } from "@/components/preview/preview-frame"
import { ScaledFrame } from "./scaled-frame"
import { StyleSelect } from "./style-select"

export type CompareMode = "split" | "wipe"

export type StyleViewerProps = {
  a: string
  onAChange: (slug: string) => void
  /** Second style for compare mode, or null for a single view. */
  b: string | null
  onBChange: (slug: string | null) => void
  page: SitePage
  onPageChange: (page: SitePage) => void
  mode: CompareMode
  onModeChange: (mode: CompareMode) => void
  viewport: ViewportId
  onViewportChange: (v: ViewportId) => void
  /** Whether compare can be closed (false on /compare). */
  closableCompare?: boolean
  /** CSS height of the stage when not presenting. */
  height?: string
}

const src = (page: SitePage, style: string) => `/preview/site/${page}?style=${style}`

/**
 * The Lumen sample site in one style — or two, side by side or as a wipe.
 * Style changes travel by postMessage, so frames never reload; scroll is synced
 * section by section, and in-frame navigation is mirrored to the other frame.
 */
export function StyleViewer({
  a,
  onAChange,
  b,
  onBChange,
  page,
  onPageChange,
  mode,
  onModeChange,
  viewport,
  onViewportChange,
  closableCompare = true,
  height = "min(78vh, 60rem)",
}: StyleViewerProps) {
  const shellRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const frameA = useRef<HTMLIFrameElement>(null)
  const frameB = useRef<HTMLIFrameElement>(null)
  const framePage = useRef(new Map<Window, SitePage | null>())
  const leader = useRef<Window | null>(null)
  const synced = useRef(new WeakSet<Window>())
  const [ratio, setRatio] = useState(0.5)
  const [dragging, setDragging] = useState(false)
  const [presenting, setPresenting] = useState(false)

  // Frame URLs are fixed per mount; later changes are messages.
  const [srcA] = useState(() => src(page, a))
  const [srcB, setSrcB] = useState(() => (b ? src(page, b) : ""))
  const comparing = b !== null

  const send = useCallback((frame: HTMLIFrameElement | null, msg: ParentToPreview) => {
    frame?.contentWindow?.postMessage(msg, window.location.origin)
  }, [])

  useEffect(
    () => send(frameA.current, { source: "modulo", type: "set-style", style: a }),
    [a, send],
  )
  useEffect(() => {
    if (b) send(frameB.current, { source: "modulo", type: "set-style", style: b })
  }, [b, send])

  // Keep every frame on the current page.
  useEffect(() => {
    for (const f of [frameA.current, frameB.current]) {
      const w = f?.contentWindow
      if (w && framePage.current.has(w) && framePage.current.get(w) !== page) {
        send(f, { source: "modulo", type: "navigate", page })
      }
    }
  }, [page, send])

  // ------------------------------------------------------------------ scroll sync
  const syncFrom = useCallback((from: Window) => {
    const fa = frameA.current?.contentWindow
    const fb = frameB.current?.contentWindow
    const to = from === fa ? fb : from === fb ? fa : null
    if (!to) return
    try {
      const sd = from.document
      const td = to.document
      const y = from.scrollY
      const max = sd.documentElement.scrollHeight - from.innerHeight
      const tmax = td.documentElement.scrollHeight - to.innerHeight
      if (y >= max - 2) return to.scrollTo({ top: tmax, behavior: "instant" })
      // Anchor on the section at the top of the viewport, then its progress.
      const sections = [...sd.querySelectorAll<HTMLElement>("[data-section]")]
      let anchor: HTMLElement | undefined
      for (const s of sections) if (s.getBoundingClientRect().top + y <= y + 1) anchor = s
      if (!anchor) return to.scrollTo({ top: (y / Math.max(1, max)) * tmax, behavior: "instant" })
      const top = anchor.getBoundingClientRect().top + y
      const progress = (y - top) / Math.max(1, anchor.offsetHeight)
      const match = td.querySelector<HTMLElement>(`[data-section="${anchor.dataset.section}"]`)
      if (!match) return
      const mtop = match.getBoundingClientRect().top + to.scrollY
      to.scrollTo({ top: mtop + progress * match.offsetHeight, behavior: "instant" })
    } catch {
      /* frame mid-navigation */
    }
  }, [])

  const attachSync = useCallback(
    (win: Window) => {
      if (synced.current.has(win)) return
      synced.current.add(win)
      let raf = 0
      const lead = () => (leader.current = win)
      for (const ev of ["pointerdown", "wheel", "touchstart", "keydown"]) {
        win.addEventListener(ev, lead, { passive: true })
      }
      win.addEventListener(
        "scroll",
        () => {
          if (leader.current !== win) return
          cancelAnimationFrame(raf)
          raf = requestAnimationFrame(() => syncFrom(win))
        },
        { passive: true },
      )
    },
    [syncFrom],
  )

  // ------------------------------------------------------------------ actions
  const stepA = useCallback((dir: 1 | -1) => onAChange(cycleStyle(a, dir)), [a, onAChange])
  const stepB = useCallback(
    (dir: 1 | -1) => {
      if (!b) return
      let next = cycleStyle(b, dir)
      if (next === a) next = cycleStyle(next, dir)
      onBChange(next)
    },
    [a, b, onBChange],
  )

  const toggleCompare = useCallback(() => {
    if (comparing) {
      if (closableCompare) onBChange(null)
      return
    }
    const next = cycleStyle(a, 1)
    setSrcB(src(page, next))
    onBChange(next)
  }, [comparing, closableCompare, onBChange, a, page])

  const togglePresent = useCallback(async () => {
    const shell = shellRef.current
    if (!shell) return
    if (document.fullscreenElement) return void (await document.exitFullscreen().catch(() => {}))
    if (presenting) return setPresenting(false)
    if (shell.requestFullscreen && document.fullscreenEnabled) {
      await shell.requestFullscreen().catch(() => setPresenting(true))
    } else setPresenting(true)
  }, [presenting])

  useEffect(() => {
    const onChange = () => setPresenting(document.fullscreenElement === shellRef.current)
    document.addEventListener("fullscreenchange", onChange)
    return () => document.removeEventListener("fullscreenchange", onChange)
  }, [])

  const escape = useCallback(() => {
    if (document.fullscreenElement) return
    if (presenting) setPresenting(false)
    else if (comparing && closableCompare) onBChange(null)
  }, [presenting, comparing, closableCompare, onBChange])

  const onKey = useCallback(
    (key: string, shift: boolean) => {
      if (key === "ArrowLeft") (shift && comparing ? stepB : stepA)(-1)
      else if (key === "ArrowRight") (shift && comparing ? stepB : stepA)(1)
      else if (key === "c") toggleCompare()
      else if (key === "f") void togglePresent()
      else if (key === "Escape") escape()
    },
    [comparing, stepA, stepB, toggleCompare, togglePresent, escape],
  )

  useHotkeys({
    ArrowLeft: (e) => onKey("ArrowLeft", e.shiftKey),
    ArrowRight: (e) => onKey("ArrowRight", e.shiftKey),
    c: () => onKey("c", false),
    f: () => onKey("f", false),
    Escape: () => onKey("Escape", false),
  })

  // ------------------------------------------------------------------ frame ready
  /** A frame (re)loaded: record its page, attach scroll sync, bring it to the current state. */
  const frameReady = useCallback(
    (win: Window) => {
      const isA = win === frameA.current?.contentWindow
      const frame = isA ? frameA.current : frameB.current
      let path = ""
      try {
        path = win.location.pathname
      } catch {
        return
      }
      const p = pageFromPath(path)
      if (!p) return // still about:blank
      framePage.current.set(win, p)
      attachSync(win)
      send(frame, { source: "modulo", type: "set-style", style: isA ? a : (b ?? a) })
      if (p !== page) send(frame, { source: "modulo", type: "navigate", page })
    },
    [a, b, page, send, attachSync],
  )
  const onFrameLoad = useCallback(
    (f: HTMLIFrameElement) => f.contentWindow && frameReady(f.contentWindow),
    [frameReady],
  )

  // ------------------------------------------------------------------ messages
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== window.location.origin || !isModuloMessage<PreviewToParent>(e.data)) return
      const wa = frameA.current?.contentWindow
      const wb = frameB.current?.contentWindow
      const from = e.source as Window | null
      if (!from || (from !== wa && from !== wb)) return
      const isA = from === wa
      const msg = e.data
      if (msg.type === "ready") {
        frameReady(from)
      } else if (msg.type === "navigated") {
        const p = pageFromPath(msg.path)
        framePage.current.set(from, p)
        if (p && p !== page) onPageChange(p)
      } else if (msg.type === "swipe") {
        ;(isA ? stepA : stepB)(msg.dir)
      } else if (msg.type === "key" && !msg.meta) {
        onKey(msg.key, msg.shift)
      }
    }
    window.addEventListener("message", onMessage)
    return () => window.removeEventListener("message", onMessage)
  }, [page, frameReady, onPageChange, stepA, stepB, onKey])

  // ------------------------------------------------------------------ divider
  const ratioFromEvent = (clientX: number) => {
    const r = stageRef.current?.getBoundingClientRect()
    if (!r) return
    setRatio(Math.min(0.85, Math.max(0.15, (clientX - r.left) / r.width)))
  }

  const vw = comparing ? 0 : VIEWPORTS[viewport].width
  const nameA = getStyle(a)?.name ?? a
  const nameB = b ? (getStyle(b)?.name ?? b) : ""

  return (
    <div
      ref={shellRef}
      className={cn(
        "flex flex-col overflow-hidden rounded-2xl border border-line bg-panel",
        presenting && "m-presenting",
      )}
    >
      {/* Toolbar ------------------------------------------------------- */}
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 border-b border-line px-2 py-1.5">
        <div className="flex min-w-0 items-center">
          <button
            type="button"
            className="m-icon-btn"
            onClick={() => stepA(-1)}
            aria-label="Previous style"
          >
            <Icon name="arrowLeft" size={16} />
          </button>
          <StyleSelect
            value={a}
            onChange={onAChange}
            label={comparing ? "Left style" : "Style"}
            disabled={b}
          />
          <button
            type="button"
            className="m-icon-btn"
            onClick={() => stepA(1)}
            aria-label="Next style"
          >
            <Icon name="arrowRight" size={16} />
          </button>
        </div>

        {comparing && b && (
          <div className="flex min-w-0 items-center">
            <span className="m-meta px-1">vs</span>
            <StyleSelect
              value={b}
              onChange={(v) => onBChange(v)}
              label="Right style"
              disabled={a}
            />
            {closableCompare && (
              <button
                type="button"
                className="m-icon-btn"
                onClick={() => onBChange(null)}
                aria-label="Close compare"
              >
                <Icon name="close" size={16} />
              </button>
            )}
          </div>
        )}

        <div role="group" aria-label="Page" className="flex rounded-full bg-panel-2 p-0.5">
          {SITE_PAGES.map((p) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={page === p.id}
              onClick={() => onPageChange(p.id)}
              className="m-target h-8 rounded-full px-3 text-xs font-medium text-ink-2 aria-pressed:bg-panel aria-pressed:text-ink aria-pressed:shadow-sm"
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-0.5">
          {comparing ? (
            <div
              role="group"
              aria-label="Compare mode"
              className="flex rounded-full bg-panel-2 p-0.5"
            >
              {(["split", "wipe"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  aria-pressed={mode === m}
                  onClick={() => onModeChange(m)}
                  className="m-target h-8 rounded-full px-3 text-xs font-medium text-ink-2 aria-pressed:bg-panel aria-pressed:text-ink aria-pressed:shadow-sm"
                >
                  {m === "split" ? "Side by side" : "Wipe"}
                </button>
              ))}
            </div>
          ) : (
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
                  onClick={() => onViewportChange(id)}
                  title={`${VIEWPORTS[id].label}${VIEWPORTS[id].width ? ` · ${VIEWPORTS[id].width}px` : ""}`}
                  aria-label={`${VIEWPORTS[id].label} viewport`}
                  className="m-icon-btn size-8 aria-pressed:bg-panel aria-pressed:text-ink aria-pressed:shadow-sm"
                >
                  <Icon name={VIEWPORTS[id].icon} size={16} />
                </button>
              ))}
            </div>
          )}
          {(closableCompare || !comparing) && (
            <button
              type="button"
              className={cn("m-icon-btn", comparing && "bg-panel-2 text-ink")}
              onClick={toggleCompare}
              aria-pressed={comparing}
              aria-label="Compare with another style"
              title="Compare (C)"
            >
              <Icon name="columns" size={16} />
            </button>
          )}
          <a
            href={src(page, a)}
            target="_blank"
            rel="noopener"
            className="m-icon-btn"
            aria-label="Open sample site in a new tab"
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

      {/* Stage --------------------------------------------------------- */}
      <div
        ref={stageRef}
        className={cn(
          "relative shrink-0 overflow-hidden bg-panel-2",
          presenting && "flex-1",
          vw > 0 && "m-lattice",
        )}
        style={{ height: presenting ? undefined : height }}
      >
        <div
          className="absolute inset-y-0 left-0"
          style={{
            width: comparing && mode === "split" ? `${ratio * 100}%` : "100%",
            clipPath:
              comparing && mode === "wipe" ? `inset(0 ${(1 - ratio) * 100}% 0 0)` : undefined,
            zIndex: 1,
            pointerEvents: dragging ? "none" : undefined,
          }}
        >
          <ScaledFrame
            src={srcA}
            title={`Lumen sample site — ${nameA}`}
            virtualWidth={vw}
            frameRef={frameA}
            onLoad={onFrameLoad}
            showWidth={!comparing}
          />
        </div>

        {comparing && srcB && (
          <div
            className="absolute inset-y-0 right-0"
            style={{
              width: mode === "split" ? `${(1 - ratio) * 100}%` : "100%",
              pointerEvents: dragging ? "none" : undefined,
            }}
          >
            <ScaledFrame
              src={srcB}
              title={`Lumen sample site — ${nameB}`}
              frameRef={frameB}
              onLoad={onFrameLoad}
            />
          </div>
        )}

        {comparing && (
          <>
            <span className="m-meta pointer-events-none absolute bottom-2 left-2 z-10 rounded-full bg-black/70 px-2.5 py-1 !text-white backdrop-blur">
              {nameA}
            </span>
            <span className="m-meta pointer-events-none absolute right-2 bottom-2 z-10 rounded-full bg-black/70 px-2.5 py-1 !text-white backdrop-blur">
              {nameB}
            </span>
            <div
              role="separator"
              aria-orientation="vertical"
              aria-label="Resize comparison"
              aria-valuemin={15}
              aria-valuemax={85}
              aria-valuenow={Math.round(ratio * 100)}
              tabIndex={0}
              className="group absolute inset-y-0 z-20 flex w-11 -translate-x-1/2 cursor-col-resize touch-none items-center justify-center outline-none"
              style={{ left: `${ratio * 100}%` }}
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId)
                setDragging(true)
                ratioFromEvent(e.clientX)
              }}
              onPointerMove={(e) => dragging && ratioFromEvent(e.clientX)}
              onPointerUp={() => setDragging(false)}
              onPointerCancel={() => setDragging(false)}
              onDoubleClick={() => setRatio(0.5)}
              onKeyDown={(e) => {
                const d = { ArrowLeft: -0.05, ArrowRight: 0.05 }[e.key]
                if (d) {
                  e.preventDefault()
                  setRatio((r) => Math.min(0.85, Math.max(0.15, r + d)))
                } else if (e.key === "Home" || e.key === "End") {
                  e.preventDefault()
                  setRatio(e.key === "Home" ? 0.15 : 0.85)
                }
              }}
            >
              <span className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-ink/80 shadow-[0_0_0_1px_rgb(255_255_255/0.4)]" />
              <span className="relative grid h-12 w-7 place-items-center rounded-full border border-line-2 bg-panel text-ink-2 shadow-lg transition-transform group-focus-visible:ring-2 group-focus-visible:ring-accent group-active:scale-110">
                <svg width="12" height="16" viewBox="0 0 12 16" aria-hidden="true">
                  <path
                    d="M3 2v12M9 2v12"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

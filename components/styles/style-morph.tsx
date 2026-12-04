"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { StyleMini } from "./style-mini"
import { ScaledFrame } from "@/components/viewer/scaled-frame"
import { isModuloMessage, type PreviewToParent } from "@/lib/preview-protocol"
import { readyStyles } from "@/lib/registry/styles"
import { cn } from "@/lib/cn"
import { useReducedMotion } from "@/lib/use-media"

const INTERVAL = 3200

/**
 * Home hero: one Lumen page morphing through every ready style. Auto-cycles only
 * while visible, not hovered/focused, and never with reduced motion. Tap a chip
 * (or swipe) to drive it by hand.
 */
export function StyleMorph() {
  const [i, setI] = useState(0)
  const [hold, setHold] = useState(false)
  const [visible, setVisible] = useState(true)
  const reduced = useReducedMotion()
  const rootRef = useRef<HTMLDivElement>(null)
  const swipe = useRef<{ x: number; y: number } | null>(null)
  const frameRef = useRef<HTMLIFrameElement>(null)
  const [live, setLive] = useState(false)
  const [src] = useState(() => `/preview/site/home?style=${readyStyles[0]!.slug}`)
  const current = readyStyles[i % readyStyles.length]!

  // The real Lumen site, morphing (colours/radii crossfade) between styles.
  useEffect(() => {
    frameRef.current?.contentWindow?.postMessage(
      { source: "modulo", type: "set-style", style: current.slug, morph: true },
      window.location.origin,
    )
  }, [current.slug, live])

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== window.location.origin || e.source !== frameRef.current?.contentWindow)
        return
      if (isModuloMessage<PreviewToParent>(e.data) && e.data.type === "ready") setLive(true)
    }
    window.addEventListener("message", onMessage)
    return () => window.removeEventListener("message", onMessage)
  }, [])

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(!!e?.isIntersecting), {
      threshold: 0.2,
    })
    if (rootRef.current) io.observe(rootRef.current)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (hold || !visible || reduced) return
    const id = window.setInterval(() => {
      if (!document.hidden) setI((n) => (n + 1) % readyStyles.length)
    }, INTERVAL)
    return () => window.clearInterval(id)
  }, [hold, visible, reduced])

  const go = (dir: 1 | -1) => setI((n) => (n + dir + readyStyles.length) % readyStyles.length)

  return (
    <div
      ref={rootRef}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHold(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setHold(false)}
    >
      <div
        className="relative overflow-hidden rounded-[1.25rem] border border-line bg-panel shadow-[0_30px_80px_-40px_rgb(0_0_0/0.35)]"
        onPointerDown={(e) => {
          if (e.pointerType === "touch") swipe.current = { x: e.clientX, y: e.clientY }
        }}
        onPointerUp={(e) => {
          const s = swipe.current
          swipe.current = null
          if (!s) return
          const dx = e.clientX - s.x
          if (Math.abs(dx) > 50 && Math.abs(e.clientY - s.y) < Math.abs(dx) * 0.6) {
            setHold(true)
            go(dx < 0 ? 1 : -1)
          }
        }}
        style={{ touchAction: "pan-y pinch-zoom" }}
      >
        <div className="relative aspect-[16/10]">
          {/* Lightweight poster until the live site is ready. */}
          <StyleMini
            slug={current.slug}
            className={`absolute inset-0 transition-opacity duration-500 ${live ? "opacity-0" : ""}`}
          />
          <div
            aria-hidden="true"
            inert
            className={`absolute inset-0 transition-opacity duration-500 ${live ? "" : "opacity-0"}`}
          >
            <ScaledFrame
              src={src}
              title="Lumen sample site"
              virtualWidth={1280}
              interactive={false}
              frameRef={frameRef}
              onLoad={() => setLive(true)}
            />
          </div>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between gap-3">
        <p className="m-meta">
          {String(i + 1).padStart(2, "0")} / {String(readyStyles.length).padStart(2, "0")}
          <span className="ml-3 hidden sm:inline">
            {reduced ? "Tap a style" : hold ? "Paused" : "Auto-cycling"}
          </span>
        </p>
        <Link
          href={`/styles/${current.slug}`}
          className="group flex min-h-11 items-center gap-2 text-sm font-medium"
        >
          {current.name}
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
            →
          </span>
        </Link>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label="Choose a style">
        {readyStyles.map((s, n) => (
          <button
            key={s.slug}
            type="button"
            aria-pressed={n === i}
            onClick={() => {
              setHold(true)
              setI(n)
            }}
            className={cn("m-chip", n === i && "font-medium")}
          >
            <span className="flex -space-x-1" aria-hidden="true">
              {s.swatches.slice(0, 3).map((c) => (
                <span
                  key={c}
                  className="size-2.5 rounded-full ring-1 ring-black/10"
                  style={{ background: c }}
                />
              ))}
            </span>
            {s.name.replace(/ \/.*$/, "")}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {current.name}
      </p>
    </div>
  )
}

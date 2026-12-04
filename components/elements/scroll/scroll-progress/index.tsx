"use client"

/**
 * Scroll progress — a reading-progress indicator driven by CSS scroll-driven
 * animations (animation-timeline: scroll()), so it costs no JavaScript per
 * frame. Browsers without support get a tiny passive scroll listener instead.
 * It never changes how the page scrolls.
 */
import { useEffect, useRef, type RefObject } from "react"

export function ScrollProgress({
  kind = "bar",
  scroller,
}: {
  kind?: "bar" | "ring"
  scroller: RefObject<HTMLElement | null>
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (CSS.supports("animation-timeline: scroll()")) return
    const el = scroller.current
    if (!el) return
    const update = () => {
      const p = el.scrollTop / Math.max(1, el.scrollHeight - el.clientHeight)
      ref.current?.style.setProperty("--p", String(p))
    }
    update()
    el.addEventListener("scroll", update, { passive: true })
    return () => el.removeEventListener("scroll", update)
  }, [scroller])

  if (kind === "ring")
    return (
      <div
        ref={ref}
        aria-hidden="true"
        className="progress-host sticky top-3 z-10 ml-auto size-12 [--p:0]"
      >
        <svg viewBox="0 0 48 48" className="size-full -rotate-90">
          <circle
            cx="24"
            cy="24"
            r="20"
            fill="none"
            strokeWidth="4"
            style={{ stroke: "var(--s-surface-2)" }}
          />
          <circle
            className="progress-ring"
            cx="24"
            cy="24"
            r="20"
            fill="none"
            strokeWidth="4"
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray="1"
            style={{ stroke: "var(--s-accent)", strokeDashoffset: "calc(1 - var(--p))" }}
          />
        </svg>
        <style>{css}</style>
      </div>
    )

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="progress-host sticky top-0 z-10 h-1 w-full bg-s-surface-2 [--p:0]"
    >
      <div
        className="progress-bar h-full origin-left bg-s-accent"
        style={{ transform: "scaleX(var(--p))" }}
      />
      <style>{css}</style>
    </div>
  )
}

const css = `
@supports (animation-timeline: scroll()) {
  .progress-bar { animation: progress-x linear both; animation-timeline: scroll(nearest block); }
  .progress-ring { animation: progress-ring linear both; animation-timeline: scroll(nearest block); }
}
@keyframes progress-x { from { transform: scaleX(0) } to { transform: scaleX(1) } }
@keyframes progress-ring { from { stroke-dashoffset: 1 } to { stroke-dashoffset: 0 } }
`

export default function Demo({ variant = "bar" }: { variant?: string }) {
  const scroller = useRef<HTMLDivElement>(null)
  return (
    <div className="grid min-h-full grid-cols-[minmax(0,1fr)] place-items-center p-6 font-s-body text-s-fg">
      <div
        ref={scroller}
        tabIndex={0}
        aria-label="Article (scrollable)"
        className="relative h-80 w-full max-w-lg overflow-y-auto overscroll-contain rounded-s-lg bg-s-surface s-focus s-line"
      >
        <ScrollProgress kind={variant as "bar" | "ring"} scroller={scroller} />
        <article className={`px-6 pb-8 ${variant === "ring" ? "-mt-12" : "pt-6"}`}>
          <p className="s-eyebrow">Essay · 6 min</p>
          <h3 className="s-display mt-2 text-3xl">On keeping things</h3>
          {Array.from({ length: 6 }, (_, i) => (
            <p key={i} className="mt-4 text-s-muted">
              The things we keep say more about us than the things we buy. A chipped bowl, a
              re-soled boot, a chair that has outlived two flats and one marriage. Repair is a kind
              of attention, and attention is the rarest thing we own.
            </p>
          ))}
        </article>
      </div>
    </div>
  )
}

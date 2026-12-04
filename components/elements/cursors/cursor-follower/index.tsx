"use client"

/**
 * Cursor follower — a soft ring that trails a fine pointer with spring physics
 * and grows over interactive targets. The system cursor stays visible (we never
 * hide it), and on touch the effect becomes a ripple where you tap. Disabled
 * entirely with reduced motion.
 */
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react"
import { useRef, useState, type PointerEvent, type ReactNode } from "react"

type Tap = { id: number; x: number; y: number }
let tapId = 0

export function CursorArea({
  children,
  mode = "ring",
}: {
  children: ReactNode
  mode?: "ring" | "dot" | "blend"
}) {
  const reduce = useReducedMotion()
  const area = useRef<HTMLDivElement>(null)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.6 })
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.6 })
  const [fine, setFine] = useState(false)
  const [hot, setHot] = useState(false)
  const [taps, setTaps] = useState<Tap[]>([])

  const local = (e: PointerEvent) => {
    const r = area.current!.getBoundingClientRect()
    return { x: e.clientX - r.left, y: e.clientY - r.top }
  }

  const size = mode === "dot" ? (hot ? 40 : 10) : hot ? 64 : 32

  return (
    <div
      ref={area}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || reduce) return
        const p = local(e)
        x.set(p.x)
        y.set(p.y)
        setFine(true)
        setHot(!!(e.target as HTMLElement).closest("a, button"))
      }}
      onPointerLeave={() => setFine(false)}
      onPointerDown={(e) => {
        if (e.pointerType === "mouse" || reduce) return
        const p = local(e)
        const id = tapId++
        setTaps((t) => [...t, { id, ...p }])
      }}
      className="relative isolate overflow-hidden"
    >
      {children}
      {fine && !reduce && (
        <motion.span
          aria-hidden="true"
          style={{ x: sx, y: sy, width: size, height: size }}
          className={`pointer-events-none absolute top-0 left-0 z-10 -translate-x-1/2 -translate-y-1/2 rounded-full transition-[width,height] duration-200 ${
            mode === "blend"
              ? "bg-white mix-blend-difference"
              : mode === "dot"
                ? "bg-s-accent/80"
                : "border-2 border-s-accent"
          }`}
        />
      )}
      {taps.map((t) => (
        <span
          key={t.id}
          aria-hidden="true"
          onAnimationEnd={() => setTaps((ts) => ts.filter((x) => x.id !== t.id))}
          style={{ left: t.x, top: t.y }}
          className="pointer-events-none absolute z-10 size-16 -translate-x-1/2 -translate-y-1/2 animate-[tap-ring_500ms_ease-out_forwards] rounded-full border-2 border-s-accent"
        />
      ))}
      <style>{`@keyframes tap-ring { from { scale: .2; opacity: 1 } to { scale: 1.4; opacity: 0 } }`}</style>
    </div>
  )
}

export default function Demo({ variant = "ring" }: { variant?: string }) {
  return (
    <div className="grid min-h-full grid-cols-[minmax(0,1fr)] font-s-body text-s-fg">
      <CursorArea mode={variant as "ring" | "dot" | "blend"}>
        <div className="grid min-h-[22rem] place-items-center p-10 text-center">
          <div>
            <h2 className="s-display text-[clamp(2rem,6vw,4rem)]">Move around.</h2>
            <p className="mt-2 text-s-muted">On a touchscreen, tap anywhere.</p>
            <div className="mt-6 flex justify-center gap-3">
              <a href="#" onClick={(e) => e.preventDefault()} className="s-btn s-btn-primary">
                Hover me
              </a>
              <button type="button" className="s-btn s-btn-secondary">
                And me
              </button>
            </div>
          </div>
        </div>
      </CursorArea>
    </div>
  )
}

"use client"

/**
 * Tilt card — a 3D tilt that follows a fine pointer, with a moving glare.
 * Updates CSS variables in a rAF (no React re-render per move). On touch the
 * card tilts toward where you press; with reduced motion it stays flat.
 */
import { useRef, type PointerEvent, type ReactNode } from "react"

export function TiltCard({
  children,
  max = 10,
  glare = true,
}: {
  children: ReactNode
  max?: number
  glare?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const frame = useRef(0)

  const set = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => {
      el.style.setProperty("--rx", `${(0.5 - py) * max * 2}deg`)
      el.style.setProperty("--ry", `${(px - 0.5) * max * 2}deg`)
      el.style.setProperty("--gx", `${px * 100}%`)
      el.style.setProperty("--gy", `${py * 100}%`)
      el.style.setProperty("--go", "1")
    })
  }
  const reset = () => {
    cancelAnimationFrame(frame.current)
    const el = ref.current
    if (!el) return
    el.style.setProperty("--rx", "0deg")
    el.style.setProperty("--ry", "0deg")
    el.style.setProperty("--go", "0")
  }

  return (
    <div className="[perspective:900px]">
      <div
        ref={ref}
        onPointerMove={set}
        onPointerDown={set}
        onPointerLeave={reset}
        onPointerUp={(e) => e.pointerType !== "mouse" && reset()}
        onPointerCancel={reset}
        style={{ touchAction: "pan-y" }}
        className="relative [transform:rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] overflow-hidden rounded-s-lg bg-s-surface shadow-s-lg transition-transform duration-150 ease-out [transform-style:preserve-3d] s-line motion-reduce:transition-none"
      >
        {children}
        {glare && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[var(--go,0)] mix-blend-soft-light transition-opacity duration-300 [background:radial-gradient(circle_at_var(--gx,50%)_var(--gy,50%),rgb(255_255_255/0.35),transparent_55%)]"
          />
        )}
      </div>
    </div>
  )
}

export default function Demo({ variant = "product" }: { variant?: string }) {
  return (
    <div className="grid min-h-full grid-cols-[minmax(0,1fr)] place-items-center p-10 font-s-body text-s-fg">
      <div className="w-full max-w-xs">
        <TiltCard max={variant === "subtle" ? 5 : 10} glare={variant !== "subtle"}>
          {variant === "profile" ? (
            <div className="grid justify-items-center p-8 text-center">
              <span
                aria-hidden="true"
                className="grid size-20 place-items-center rounded-full bg-s-accent font-s-display text-2xl font-bold text-s-accent-fg"
              >
                AR
              </span>
              <h3 className="mt-4 font-s-display text-xl font-semibold">Ada Ruiz</h3>
              <p className="text-sm text-s-muted">Lighting designer · Porto</p>
              <a href="#" className="s-btn s-btn-secondary mt-5">
                Follow
              </a>
            </div>
          ) : (
            <>
              <div className="relative aspect-square bg-s-surface-2" aria-hidden="true">
                <div className="absolute inset-[18%] [transform:translateZ(40px)] rounded-full bg-[radial-gradient(circle_at_35%_30%,var(--s-accent-2),var(--s-accent))] shadow-s-lg" />
              </div>
              <div className="p-5">
                <p className="s-eyebrow">Limited edition</p>
                <h3 className="mt-1 font-s-display text-xl font-semibold">Orb, Ember</h3>
                <p className="mt-1 text-sm text-s-muted">Hand-blown glass · $189</p>
              </div>
            </>
          )}
        </TiltCard>
      </div>
    </div>
  )
}

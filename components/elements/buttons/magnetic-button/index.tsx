"use client"

/**
 * Magnetic button — leans toward a fine pointer, springs back on leave and
 * presses on touch. Styling comes from Modulo style tokens (`--s-*`), so it
 * re-skins with any style. Reduced motion: no magnet, press state only.
 */
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react"
import { useRef, type ReactNode } from "react"

type Variant = "solid" | "outline" | "ghost"

const variantClass: Record<Variant, string> = {
  solid: "bg-s-accent text-s-accent-fg shadow-s-sm",
  outline:
    "border-[length:var(--s-border-width)] border-s-border bg-s-surface text-s-fg [--s-border-width:max(1px,var(--s-border-width))]",
  ghost: "bg-transparent text-s-fg underline decoration-s-accent decoration-2 underline-offset-4",
}

export function MagneticButton({
  children,
  variant = "solid",
  strength = 0.35,
  onClick,
}: {
  children: ReactNode
  variant?: Variant
  /** Fraction of the pointer offset the button follows (0–1). */
  strength?: number
  onClick?: () => void
}) {
  const ref = useRef<HTMLButtonElement>(null)
  const reduce = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 260, damping: 18, mass: 0.6 })
  const springY = useSpring(y, { stiffness: 260, damping: 18, mass: 0.6 })

  const onPointerMove = (e: React.PointerEvent) => {
    // Only mice/trackpads get the magnet; touch would fight the user's finger.
    if (reduce || e.pointerType !== "mouse" || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * strength)
    y.set((e.clientY - (r.top + r.height / 2)) * strength)
  }
  const reset = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={onClick}
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
      onBlur={reset}
      style={{ x: springX, y: springY }}
      whileTap={{ scale: 0.95 }}
      className={`inline-flex min-h-12 touch-manipulation items-center gap-2 rounded-s-btn px-6 font-s-body text-base font-semibold select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-s-ring ${variantClass[variant]}`}
    >
      {children}
    </motion.button>
  )
}

export default function Demo({ variant = "solid" }: { variant?: string }) {
  const v = (["solid", "outline", "ghost"].includes(variant) ? variant : "solid") as Variant
  return (
    <div className="grid min-h-full grid-cols-[minmax(0,1fr)] place-items-center p-10">
      <div className="flex flex-col items-center gap-6">
        <MagneticButton variant={v}>
          Get early access
          <span aria-hidden="true">→</span>
        </MagneticButton>
        <p className="text-sm text-s-muted">Move a mouse near it — or tap.</p>
      </div>
    </div>
  )
}

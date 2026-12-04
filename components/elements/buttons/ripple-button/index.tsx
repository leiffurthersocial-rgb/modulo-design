"use client"

/**
 * Ripple button — an ink ripple grows from the exact point of contact (pointer
 * or touch); keyboard presses ripple from the centre. Ripples are transform +
 * opacity only and are removed when their animation ends.
 */
import { useState, type PointerEvent, type ReactNode } from "react"

type Ripple = { id: number; x: number; y: number; size: number }
let nextId = 0

export function RippleButton({
  children,
  tone = "primary",
  onClick,
}: {
  children: ReactNode
  tone?: "primary" | "secondary" | "icon"
  onClick?: () => void
}) {
  const [ripples, setRipples] = useState<Ripple[]>([])

  const add = (el: HTMLElement, x?: number, y?: number) => {
    const r = el.getBoundingClientRect()
    const size = Math.hypot(r.width, r.height) * 2
    setRipples((rs) => [
      ...rs,
      {
        id: nextId++,
        x: (x ?? r.left + r.width / 2) - r.left,
        y: (y ?? r.top + r.height / 2) - r.top,
        size,
      },
    ])
  }

  return (
    <button
      type="button"
      onPointerDown={(e: PointerEvent<HTMLButtonElement>) =>
        add(e.currentTarget, e.clientX, e.clientY)
      }
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && !e.repeat && add(e.currentTarget)}
      onClick={onClick}
      className={`s-btn relative overflow-hidden ${
        tone === "primary"
          ? "s-btn-primary"
          : tone === "secondary"
            ? "s-btn-secondary"
            : "s-btn-secondary !size-14 !rounded-full !p-0"
      }`}
    >
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
      {ripples.map((r) => (
        <span
          key={r.id}
          aria-hidden="true"
          onAnimationEnd={() => setRipples((rs) => rs.filter((x) => x.id !== r.id))}
          style={{ left: r.x - r.size / 2, top: r.y - r.size / 2, width: r.size, height: r.size }}
          className="pointer-events-none absolute animate-[ripple_600ms_ease-out_forwards] rounded-full bg-current opacity-25 motion-reduce:animate-[ripple-fade_300ms_ease-out_forwards]"
        />
      ))}
      <style>{`
        @keyframes ripple { from { transform: scale(0); opacity: .3 } to { transform: scale(1); opacity: 0 } }
        @keyframes ripple-fade { from { opacity: .2 } to { opacity: 0 } }
      `}</style>
    </button>
  )
}

export default function Demo({ variant = "primary" }: { variant?: string }) {
  const [count, setCount] = useState(0)
  return (
    <div className="grid min-h-full grid-cols-[minmax(0,1fr)] place-items-center p-10 font-s-body text-s-fg">
      <div className="grid justify-items-center gap-4">
        <RippleButton
          tone={variant as "primary" | "secondary" | "icon"}
          onClick={() => setCount((c) => c + 1)}
        >
          {variant === "icon" ? (
            <>
              <svg
                viewBox="0 0 24 24"
                className="size-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M12 5v14M5 12h14" />
              </svg>
              <span className="sr-only">Add item</span>
            </>
          ) : (
            "Press me anywhere"
          )}
        </RippleButton>
        <p className="text-sm text-s-muted" aria-live="polite">
          Pressed {count} {count === 1 ? "time" : "times"}
        </p>
      </div>
    </div>
  )
}

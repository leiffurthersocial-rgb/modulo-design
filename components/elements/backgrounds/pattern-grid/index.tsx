"use client"

/**
 * Pattern backgrounds — grid, dots and diagonal lines drawn with CSS gradients
 * (no images), fading out with a radial mask. Cheap to paint and crisp at any
 * zoom level; the pattern colour follows the style's border token.
 */
import type { ReactNode } from "react"

const patterns = {
  grid: "[background-image:linear-gradient(var(--s-border)_1px,transparent_1px),linear-gradient(90deg,var(--s-border)_1px,transparent_1px)] [background-size:32px_32px]",
  dots: "[background-image:radial-gradient(var(--s-border)_1.5px,transparent_1.5px)] [background-size:20px_20px]",
  lines:
    "[background-image:repeating-linear-gradient(45deg,var(--s-border)_0_1px,transparent_1px_14px)]",
} as const

export function PatternBackground({
  pattern = "grid",
  children,
}: {
  pattern?: keyof typeof patterns
  children?: ReactNode
}) {
  return (
    <div className="relative isolate overflow-hidden rounded-s-lg bg-s-bg s-line">
      <div
        aria-hidden="true"
        className={`absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_75%)] ${patterns[pattern]}`}
      />
      {children}
    </div>
  )
}

export default function Demo({ variant = "grid" }: { variant?: string }) {
  return (
    <div className="grid min-h-full grid-cols-[minmax(0,1fr)] place-items-center p-6 font-s-body text-s-fg">
      <div className="w-full max-w-3xl">
        <PatternBackground pattern={variant as keyof typeof patterns}>
          <div className="grid min-h-80 place-items-center p-10 text-center">
            <div>
              <p className="s-eyebrow">Pattern · {variant}</p>
              <h2 className="s-display mt-2 text-[clamp(2rem,5vw,3.25rem)]">
                Structure you can feel.
              </h2>
              <a href="#" onClick={(e) => e.preventDefault()} className="s-btn s-btn-primary mt-6">
                Read the docs
              </a>
            </div>
          </div>
        </PatternBackground>
      </div>
    </div>
  )
}

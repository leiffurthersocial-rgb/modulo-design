"use client"

/**
 * Sticky stack — cards pin one after another and stack as you scroll, using
 * nothing but position: sticky (no scroll-jacking; the page scrolls normally).
 * Where supported, earlier cards scale back slightly via a scroll-driven
 * animation; otherwise they simply stack.
 */
import type { ReactNode } from "react"

const cards = [
  {
    n: "01",
    title: "Listen",
    body: "Two weeks of interviews before a single sketch.",
    tone: "bg-s-surface",
  },
  {
    n: "02",
    title: "Shape",
    body: "Paper, then cardboard, then pine. Always in that order.",
    tone: "bg-s-surface-2",
  },
  {
    n: "03",
    title: "Make",
    body: "Built by hand in a workshop with the door open.",
    tone: "bg-s-accent text-s-accent-fg",
  },
  {
    n: "04",
    title: "Keep",
    body: "Repaired for free, for as long as we are around.",
    tone: "bg-s-fg text-s-bg",
  },
]

export function StickyStack({ offset = 16, children }: { offset?: number; children?: ReactNode }) {
  return (
    <ol className="relative grid gap-6 pb-10">
      {cards.map((c, i) => (
        <li key={c.n} className="sticky-card sticky" style={{ top: offset + i * offset }}>
          <div
            className={`stack-inner flex min-h-52 origin-top flex-col rounded-s-lg p-6 shadow-s-lg s-line ${c.tone}`}
          >
            <span className="font-s-mono text-sm opacity-70">{c.n}</span>
            <h3 className="s-display mt-auto text-4xl">{c.title}</h3>
            <p className="mt-2 max-w-xs opacity-80">{c.body}</p>
          </div>
        </li>
      ))}
      {children}
      <style>{`
        @supports (animation-timeline: view()) {
          @media (prefers-reduced-motion: no-preference) {
            .sticky-card .stack-inner { animation: stack-back linear both; animation-timeline: view(); animation-range: exit-crossing 0% exit-crossing 100%; }
          }
        }
        @keyframes stack-back { to { transform: scale(.92); filter: brightness(.9) } }
      `}</style>
    </ol>
  )
}

export default function Demo({ variant = "tight" }: { variant?: string }) {
  return (
    <div className="grid min-h-full grid-cols-[minmax(0,1fr)] place-items-center p-6 font-s-body text-s-fg">
      <div
        tabIndex={0}
        aria-label="Process (scrollable)"
        className="h-[26rem] w-full max-w-md overflow-y-auto overscroll-contain rounded-s-lg bg-s-bg-alt px-4 s-focus s-line"
      >
        <p className="py-6 text-center text-sm text-s-muted">Scroll inside the frame ↓</p>
        <StickyStack offset={variant === "loose" ? 28 : 12} />
      </div>
    </div>
  )
}

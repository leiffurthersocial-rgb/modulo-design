"use client"

/**
 * Spotlight card — a soft light follows the pointer across a group of cards,
 * lighting borders as it passes. One listener on the group writes CSS
 * variables; on touch the light jumps to where you press.
 */
import { useRef, type PointerEvent } from "react"

const items = [
  { title: "Instant deploys", body: "Push to main, live in seconds, on every continent." },
  { title: "Preview links", body: "Every branch gets a URL you can send to anyone." },
  { title: "Edge caching", body: "Static by default, dynamic when it needs to be." },
  { title: "Rollbacks", body: "One click back to any build. No drama." },
]

export function SpotlightGroup({ size = 280 }: { size?: number }) {
  const ref = useRef<HTMLUListElement>(null)

  const move = (e: PointerEvent) => {
    for (const card of ref.current?.children ?? []) {
      const r = (card as HTMLElement).getBoundingClientRect()
      ;(card as HTMLElement).style.setProperty("--x", `${e.clientX - r.left}px`)
      ;(card as HTMLElement).style.setProperty("--y", `${e.clientY - r.top}px`)
    }
  }

  return (
    <ul
      ref={ref}
      onPointerMove={move}
      onPointerDown={move}
      style={{ ["--size" as string]: `${size}px` }}
      className="group/spot grid gap-3 sm:grid-cols-2"
    >
      {items.map((it) => (
        <li
          key={it.title}
          className="relative overflow-hidden rounded-s-lg bg-s-border [background-image:radial-gradient(var(--size)_circle_at_var(--x,-999px)_var(--y,-999px),var(--s-accent),transparent_60%)] p-px"
        >
          <div className="relative h-full rounded-[calc(var(--s-radius-lg)-1px)] bg-s-surface p-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 [background:radial-gradient(var(--size)_circle_at_var(--x,-999px)_var(--y,-999px),color-mix(in_oklab,var(--s-accent)_12%,transparent),transparent_60%)] group-hover/spot:opacity-100 [@media(hover:none)]:opacity-100"
            />
            <h3 className="relative font-s-display text-lg font-semibold">{it.title}</h3>
            <p className="relative mt-1 text-sm text-s-muted">{it.body}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}

export default function Demo({ variant = "default" }: { variant?: string }) {
  return (
    <div className="grid min-h-full grid-cols-[minmax(0,1fr)] place-items-center p-6 font-s-body text-s-fg sm:p-10">
      <div className="w-full max-w-2xl">
        <SpotlightGroup size={variant === "wide" ? 480 : 280} />
      </div>
    </div>
  )
}

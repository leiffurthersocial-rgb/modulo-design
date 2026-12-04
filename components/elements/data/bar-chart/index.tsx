"use client"

/**
 * Bar chart — an accessible SVG chart: every bar is a focusable button with a
 * label, values appear on hover, focus or tap (never hover-only), arrow keys
 * move between bars, and a visually hidden table carries the data.
 */
import { useRef, useState, type KeyboardEvent } from "react"

const data = [
  { label: "Jan", value: 42 },
  { label: "Feb", value: 58 },
  { label: "Mar", value: 51 },
  { label: "Apr", value: 74 },
  { label: "May", value: 66 },
  { label: "Jun", value: 89 },
  { label: "Jul", value: 81 },
]

export function BarChart({
  title,
  unit = "k",
  orientation = "vertical",
}: {
  title: string
  unit?: string
  orientation?: "vertical" | "horizontal"
}) {
  const [active, setActive] = useState<number | null>(null)
  const refs = useRef<(SVGGElement | null)[]>([])
  const max = Math.ceil(Math.max(...data.map((d) => d.value)) / 20) * 20
  const W = 560
  const H = 280
  const pad = { l: 36, b: 28, t: 16, r: 8 }
  const vertical = orientation === "vertical"
  const band = (vertical ? W - pad.l - pad.r : H - pad.t - pad.b) / data.length

  const onKey = (e: KeyboardEvent, i: number) => {
    const next =
      e.key === "ArrowRight" || e.key === "ArrowDown"
        ? i + 1
        : e.key === "ArrowLeft" || e.key === "ArrowUp"
          ? i - 1
          : null
    if (next === null) return
    e.preventDefault()
    e.stopPropagation()
    const n = (next + data.length) % data.length
    refs.current[n]?.focus()
  }

  return (
    <figure className="w-full">
      <figcaption className="mb-3 flex items-baseline justify-between gap-3">
        <span className="font-semibold">{title}</span>
        <span className="font-s-mono text-sm text-s-muted tabular-nums" aria-live="polite">
          {active != null ? `${data[active]!.label}: ${data[active]!.value}${unit}` : "Tap a bar"}
        </span>
      </figcaption>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full overflow-visible"
        aria-hidden={false}
        role="group"
        aria-label={title}
      >
        {[0, 0.25, 0.5, 0.75, 1].map((t) => {
          const v = Math.round(max * t)
          const p = vertical ? H - pad.b - (H - pad.t - pad.b) * t : pad.l + (W - pad.l - pad.r) * t
          return vertical ? (
            <g key={t} aria-hidden="true">
              <line
                x1={pad.l}
                x2={W - pad.r}
                y1={p}
                y2={p}
                style={{ stroke: "var(--s-border)" }}
                strokeDasharray={t ? "3 4" : undefined}
              />
              <text
                x={pad.l - 8}
                y={p + 4}
                textAnchor="end"
                fontSize="11"
                style={{ fill: "var(--s-fg-muted)" }}
              >
                {v}
              </text>
            </g>
          ) : (
            <g key={t} aria-hidden="true">
              <line
                y1={pad.t}
                y2={H - pad.b}
                x1={p}
                x2={p}
                style={{ stroke: "var(--s-border)" }}
                strokeDasharray={t ? "3 4" : undefined}
              />
              <text
                x={p}
                y={H - pad.b + 18}
                textAnchor="middle"
                fontSize="11"
                style={{ fill: "var(--s-fg-muted)" }}
              >
                {v}
              </text>
            </g>
          )
        })}
        {data.map((d, i) => {
          const len = ((vertical ? H - pad.t - pad.b : W - pad.l - pad.r) * d.value) / max
          const isActive = active === i
          const rect = vertical
            ? {
                x: pad.l + i * band + band * 0.18,
                y: H - pad.b - len,
                width: band * 0.64,
                height: len,
              }
            : { x: pad.l, y: pad.t + i * band + band * 0.18, width: len, height: band * 0.64 }
          return (
            <g
              key={d.label}
              ref={(el) => {
                refs.current[i] = el
              }}
              role="button"
              tabIndex={0}
              aria-label={`${d.label}: ${d.value}${unit}`}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
              onPointerLeave={(e) => e.pointerType === "mouse" && setActive(null)}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKey(e, i)}
              className="cursor-pointer outline-none [&:focus-visible_.bar]:stroke-[var(--s-ring)] [&:focus-visible_.bar]:[stroke-width:3]"
            >
              <rect
                {...(vertical
                  ? { x: pad.l + i * band, y: pad.t, width: band, height: H - pad.t - pad.b }
                  : { x: pad.l, y: pad.t + i * band, width: W - pad.l - pad.r, height: band })}
                fill="transparent"
              />
              <rect
                className="bar transition-opacity duration-s"
                {...rect}
                rx="4"
                style={{
                  fill: isActive ? "var(--s-accent-2)" : "var(--s-accent)",
                  opacity: active == null || isActive ? 1 : 0.45,
                }}
              />
              <text
                {...(vertical
                  ? { x: pad.l + i * band + band / 2, y: H - 8, textAnchor: "middle" }
                  : { x: pad.l - 8, y: pad.t + i * band + band / 2 + 4, textAnchor: "end" })}
                fontSize="12"
                style={{ fill: "var(--s-fg-muted)" }}
                aria-hidden="true"
              >
                {d.label}
              </text>
            </g>
          )
        })}
      </svg>
      <table className="sr-only">
        <caption>{title}</caption>
        <tbody>
          {data.map((d) => (
            <tr key={d.label}>
              <th scope="row">{d.label}</th>
              <td>
                {d.value}
                {unit}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  )
}

export default function Demo({ variant = "vertical" }: { variant?: string }) {
  return (
    <div className="grid min-h-full grid-cols-[minmax(0,1fr)] place-items-center p-6 font-s-body text-s-fg sm:p-10">
      <div className="w-full max-w-2xl rounded-s-lg bg-s-surface p-6 s-line">
        <BarChart
          key={variant}
          title="Monthly visitors, 2026"
          orientation={variant as "vertical" | "horizontal"}
        />
      </div>
    </div>
  )
}

"use client"

/**
 * Stat counter — numbers count up when they scroll into view (eased, rAF), then
 * stay put. Screen readers get the final value immediately; reduced motion skips
 * the count. Tabular figures stop the layout jiggling while counting.
 */
import { useInView, useReducedMotion } from "motion/react"
import { useEffect, useRef, useState } from "react"

export function StatCounter({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  duration = 1400,
}: {
  value: number
  decimals?: number
  prefix?: string
  suffix?: string
  duration?: number
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduce = useReducedMotion()
  const [n, setN] = useState(0)
  const format = (v: number) =>
    `${prefix}${v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`

  useEffect(() => {
    if (!inView || reduce) return
    let raf = 0
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      setN(value * (1 - Math.pow(1 - t, 4)))
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, reduce, value, duration])

  return (
    <span ref={ref} className="tabular-nums">
      <span className="sr-only">{format(value)}</span>
      <span aria-hidden="true">{format(reduce ? value : n)}</span>
    </span>
  )
}

const stats = [
  { value: 12480, label: "Teams on board", suffix: "+" },
  { value: 99.98, label: "Uptime last year", suffix: "%", decimals: 2 },
  { value: 4.9, label: "Average rating", suffix: "/5", decimals: 1 },
  { value: 38, label: "Median reply time", suffix: " min" },
]

export default function Demo({ variant = "row" }: { variant?: string }) {
  return (
    <div className="grid min-h-full grid-cols-[minmax(0,1fr)] place-items-center p-6 font-s-body text-s-fg sm:p-10">
      <dl
        className={`grid w-full max-w-4xl ${variant === "cards" ? "gap-3 sm:grid-cols-2 lg:grid-cols-4" : "divide-s-border max-sm:divide-y sm:grid-cols-4 sm:divide-x"}`}
      >
        {stats.map((s) => (
          <div
            key={s.label}
            className={`flex flex-col-reverse gap-1 ${variant === "cards" ? "rounded-s-lg bg-s-surface p-6 s-line" : "px-6 py-5"}`}
          >
            <dt className="text-sm text-s-muted">{s.label}</dt>
            <dd className="s-display text-[clamp(2rem,4vw,3rem)]">
              <StatCounter value={s.value} suffix={s.suffix} decimals={s.decimals} />
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

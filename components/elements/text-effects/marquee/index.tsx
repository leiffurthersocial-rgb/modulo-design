"use client"

/**
 * Marquee — an infinite ticker animated with transform only. Content is
 * duplicated once (aria-hidden) to loop seamlessly. Pauses on hover, keyboard
 * focus and tap; with reduced motion it becomes a static wrapped list.
 */
import { useState, type ReactNode } from "react"

export function Marquee({
  children,
  reverse = false,
  duration = 28,
  label,
}: {
  children: ReactNode
  reverse?: boolean
  /** Seconds per loop. */
  duration?: number
  label: string
}) {
  const [paused, setPaused] = useState(false)
  return (
    <div
      role="region"
      aria-label={label}
      tabIndex={0}
      onClick={() => setPaused((p) => !p)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="group relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)] outline-none focus-visible:ring-2 focus-visible:ring-s-ring motion-reduce:[mask-image:none]"
    >
      {[0, 1].map((copy) => (
        <ul
          key={copy}
          aria-hidden={copy === 1 || undefined}
          style={{
            animationDuration: `${duration}s`,
            animationDirection: reverse ? "reverse" : "normal",
            animationPlayState: paused ? "paused" : undefined,
          }}
          className="flex shrink-0 animate-[marquee_linear_infinite] items-center gap-[clamp(1.5rem,4vw,3rem)] pr-[clamp(1.5rem,4vw,3rem)] group-hover:[animation-play-state:paused] motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:[&[aria-hidden]]:hidden"
        >
          {children}
        </ul>
      ))}
      <style>{`@keyframes marquee { to { transform: translateX(-100%); } }`}</style>
    </div>
  )
}

const words = ["Light", "Calm", "Precise", "Warm", "Quiet", "Bright", "Honest", "Simple"]

function Item({ children }: { children: ReactNode }) {
  return (
    <li className="s-display text-[clamp(2rem,6vw,4rem)] whitespace-nowrap text-s-fg">
      {children}
      <span className="ml-[clamp(1.5rem,4vw,3rem)] text-s-accent" aria-hidden="true">
        ✦
      </span>
    </li>
  )
}

export default function Demo({ variant = "single" }: { variant?: string }) {
  return (
    <div className="flex min-h-full flex-col justify-center gap-4 py-10">
      <Marquee label="Lumen values">
        {words.map((w) => (
          <Item key={w}>{w}</Item>
        ))}
      </Marquee>
      {variant === "dual" && (
        <Marquee label="Lumen values, reversed" reverse duration={34}>
          {[...words].reverse().map((w) => (
            <Item key={w}>{w}</Item>
          ))}
        </Marquee>
      )}
      <p className="text-center text-sm text-s-muted">Hover, focus or tap to pause.</p>
    </div>
  )
}

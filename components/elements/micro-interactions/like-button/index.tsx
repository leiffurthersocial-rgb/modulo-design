"use client"

/**
 * Like button — a toggle (aria-pressed) whose heart pops with a burst of
 * particles when liked; the count rolls to its new value. Everything is
 * transform/opacity; with reduced motion it simply fills.
 */
import { useState } from "react"

export function LikeButton({
  initial = 128,
  kind = "heart",
}: {
  initial?: number
  kind?: "heart" | "star" | "bookmark"
}) {
  const [on, setOn] = useState(false)
  const [burst, setBurst] = useState(0)
  const count = initial + (on ? 1 : 0)
  const path = {
    heart:
      "M12 21s-7.5-4.6-9.6-9.2C1 8.4 3 5 6.4 5c2 0 3.6 1.2 5.6 3.4C14 6.2 15.6 5 17.6 5 21 5 23 8.4 21.6 11.8 19.5 16.4 12 21 12 21z",
    star: "M12 3l2.8 5.8 6.2.9-4.5 4.4 1.1 6.3L12 17.5l-5.6 2.9 1.1-6.3L3 9.7l6.2-.9z",
    bookmark: "M6 3h12v18l-6-4-6 4z",
  }[kind]
  const noun = { heart: "Like", star: "Favourite", bookmark: "Save" }[kind]

  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={() => {
        setOn((v) => !v)
        if (!on) setBurst((b) => b + 1)
      }}
      className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-s-surface py-1 pr-4 pl-2 s-focus transition-colors duration-s s-line aria-pressed:border-s-accent"
    >
      <span className="relative grid size-9 place-items-center">
        <svg
          key={on ? `on-${burst}` : "off"}
          viewBox="0 0 24 24"
          className={`size-6 transition-colors duration-s group-active:scale-90 ${on ? "text-s-accent motion-safe:animate-[like-pop_450ms_cubic-bezier(.34,1.56,.64,1)]" : "text-s-muted"}`}
          fill={on ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d={path} />
        </svg>
        {on &&
          Array.from({ length: 8 }, (_, i) => (
            <span
              key={`${burst}-${i}`}
              aria-hidden="true"
              style={{ ["--a" as string]: `${i * 45}deg` }}
              className="pointer-events-none absolute size-1.5 rounded-full bg-s-accent-2 opacity-0 motion-safe:animate-[like-burst_500ms_ease-out]"
            />
          ))}
      </span>
      <span className="font-medium">
        <span className="sr-only">{noun}, </span>
        <span
          key={count}
          className="inline-block tabular-nums motion-safe:animate-[like-roll_300ms_var(--s-ease)]"
        >
          {count}
        </span>
      </span>
      <style>{`
        @keyframes like-pop { 0% { transform: scale(.6) } 60% { transform: scale(1.25) } 100% { transform: scale(1) } }
        @keyframes like-burst { 0% { opacity: 1; transform: rotate(var(--a)) translateY(0) } 100% { opacity: 0; transform: rotate(var(--a)) translateY(-22px) scale(.4) } }
        @keyframes like-roll { from { opacity: 0; transform: translateY(-60%) } }
      `}</style>
    </button>
  )
}

export default function Demo({ variant = "heart" }: { variant?: string }) {
  return (
    <div className="grid min-h-full grid-cols-[minmax(0,1fr)] place-items-center p-10 font-s-body text-s-fg">
      <LikeButton
        key={variant}
        kind={variant as "heart" | "star" | "bookmark"}
        initial={variant === "bookmark" ? 12 : 128}
      />
    </div>
  )
}

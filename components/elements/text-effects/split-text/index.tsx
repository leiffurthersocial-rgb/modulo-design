"use client"

/**
 * Split text — a headline revealed word by word (or letter by letter) with a
 * staggered rise when it scrolls into view. The accessible name is the plain
 * sentence; the split spans are aria-hidden. Reduced motion shows it at once.
 */
import { motion, useInView, useReducedMotion } from "motion/react"
import { useRef, useState } from "react"

export function SplitText({
  text,
  by = "word",
  className = "",
}: {
  text: string
  by?: "word" | "letter" | "line"
  className?: string
}) {
  const ref = useRef<HTMLHeadingElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const reduce = useReducedMotion()
  const parts = by === "letter" ? [...text] : by === "line" ? text.split("\n") : text.split(" ")

  return (
    <h2 ref={ref} aria-label={text.replace(/\n/g, " ")} className={className}>
      {parts.map((p, i) => (
        <span
          key={i}
          aria-hidden="true"
          className={`-mb-[0.15em] inline-block overflow-hidden pb-[0.15em] align-bottom ${by === "line" ? "block" : ""}`}
        >
          <motion.span
            className="inline-block whitespace-pre"
            initial={reduce ? false : { y: "110%" }}
            animate={inView || reduce ? { y: "0%" } : undefined}
            transition={{
              duration: 0.7,
              delay: i * (by === "letter" ? 0.025 : 0.07),
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {p}
            {by === "word" && i < parts.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </h2>
  )
}

export default function Demo({ variant = "word" }: { variant?: string }) {
  const [key, setKey] = useState(0)
  const text =
    variant === "line"
      ? "Small studio.\nLarge ideas.\nNo shortcuts."
      : "Every detail is a decision."
  return (
    <div className="grid min-h-full grid-cols-[minmax(0,1fr)] place-items-center p-10 font-s-body text-s-fg">
      <div className="grid justify-items-center gap-6 text-center">
        <SplitText
          key={key}
          text={text}
          by={variant as "word" | "letter" | "line"}
          className="s-display max-w-3xl text-[clamp(2.25rem,7vw,5rem)]"
        />
        <button
          type="button"
          onClick={() => setKey((k) => k + 1)}
          className="s-btn s-btn-secondary"
        >
          Replay
        </button>
      </div>
    </div>
  )
}

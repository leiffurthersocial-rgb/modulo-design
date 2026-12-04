"use client"

/**
 * Flip card — a real button flips the card in 3D (tap, click, Enter or Space;
 * never hover-only). The hidden face is inert so focus never lands on it. With
 * reduced motion the faces crossfade instead.
 */
import { useEffect, useRef, useState } from "react"

export function FlipCard({
  front,
  back,
  axis = "y",
}: {
  front: { title: string; body: string }
  back: { title: string; body: string }
  axis?: "x" | "y"
}) {
  const [flipped, setFlipped] = useState(false)
  const frontBtn = useRef<HTMLButtonElement>(null)
  const backBtn = useRef<HTMLButtonElement>(null)
  const touched = useRef(false)

  // Move focus to the face that just became visible (the other is now inert).
  useEffect(() => {
    if (!touched.current) return
    ;(flipped ? backBtn : frontBtn).current?.focus({ preventScroll: true })
  }, [flipped])
  const flip = (next: boolean) => {
    touched.current = true
    setFlipped(next)
  }
  const rot = axis === "y" ? "[transform:rotateY(180deg)]" : "[transform:rotateX(180deg)]"
  const face =
    "absolute inset-0 flex flex-col rounded-s-lg p-6 s-line [backface-visibility:hidden] motion-reduce:transition-opacity motion-reduce:duration-300"

  return (
    <div className="[perspective:1000px]">
      <div
        className={`relative aspect-[3/4] w-full transition-transform duration-700 ease-s [transform-style:preserve-3d] motion-reduce:transition-none ${flipped ? `${rot} motion-reduce:[transform:none]` : ""}`}
      >
        <div
          inert={flipped}
          className={`${face} bg-s-surface shadow-s ${flipped ? "motion-reduce:opacity-0" : ""}`}
        >
          <p className="s-eyebrow">Question</p>
          <h3 className="mt-3 font-s-display text-2xl font-semibold">{front.title}</h3>
          <p className="mt-2 text-s-muted">{front.body}</p>
          <button
            ref={frontBtn}
            type="button"
            onClick={() => flip(true)}
            className="s-btn s-btn-primary mt-auto"
          >
            Reveal answer
          </button>
        </div>
        <div
          inert={!flipped}
          className={`${face} ${rot} bg-s-accent text-s-accent-fg shadow-s-lg motion-reduce:[transform:none] ${flipped ? "" : "motion-reduce:opacity-0"}`}
        >
          <p className="font-s-mono text-xs tracking-widest uppercase opacity-80">Answer</p>
          <h3 className="mt-3 font-s-display text-2xl font-semibold">{back.title}</h3>
          <p className="mt-2 opacity-90">{back.body}</p>
          <button
            type="button"
            ref={backBtn}
            onClick={() => flip(false)}
            className="s-btn mt-auto border-current bg-transparent text-current"
          >
            Flip back
          </button>
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        {flipped ? `Answer: ${back.title}` : ""}
      </p>
    </div>
  )
}

export default function Demo({ variant = "y" }: { variant?: string }) {
  return (
    <div className="grid min-h-full grid-cols-[minmax(0,1fr)] place-items-center p-10 font-s-body text-s-fg">
      <div className="w-full max-w-[17rem]">
        <FlipCard
          key={variant}
          axis={variant === "x" ? "x" : "y"}
          front={{ title: "What colour is a polar bear’s skin?", body: "Tap to find out." }}
          back={{
            title: "Black.",
            body: "The fur is translucent and hollow; the skin underneath soaks up heat.",
          }}
        />
      </div>
    </div>
  )
}

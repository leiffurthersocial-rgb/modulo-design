"use client"

/**
 * Scramble text — letters cycle through random glyphs before settling, left to
 * right. Runs on mount, hover, focus or tap; screen readers always get the
 * final text (the animated copy is aria-hidden). Reduced motion: no scramble.
 */
import { useCallback, useEffect, useRef, useState } from "react"

const GLYPHS = "!<>-_\\/[]{}—=+*^?#ABCDEFGHJKLMNPQRSTUVWXYZ0123456789"

export function ScrambleText({
  text,
  speed = 1,
  as: Tag = "span",
  className = "",
}: {
  text: string
  speed?: number
  as?: "span" | "h2" | "p"
  className?: string
}) {
  const [shown, setShown] = useState(text)
  const raf = useRef(0)

  const run = useCallback(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    cancelAnimationFrame(raf.current)
    const start = performance.now()
    const perChar = 40 / speed
    const tick = (now: number) => {
      const elapsed = now - start
      let done = true
      const out = [...text]
        .map((ch, i) => {
          if (ch === " ") return " "
          if (elapsed > i * perChar + 260 / speed) return ch
          done = false
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
        })
        .join("")
      setShown(out)
      if (!done) raf.current = requestAnimationFrame(tick)
    }
    raf.current = requestAnimationFrame(tick)
  }, [text, speed])

  useEffect(() => {
    run()
    return () => cancelAnimationFrame(raf.current)
  }, [run])

  return (
    <Tag className={className}>
      <span className="sr-only">{text}</span>
      <span
        aria-hidden="true"
        onPointerEnter={(e) => e.pointerType === "mouse" && run()}
        onPointerDown={(e) => e.pointerType !== "mouse" && run()}
        className="whitespace-pre-wrap"
      >
        {shown}
      </span>
    </Tag>
  )
}

export default function Demo({ variant = "headline" }: { variant?: string }) {
  return (
    <div className="grid min-h-full grid-cols-[minmax(0,1fr)] place-items-center p-10 font-s-body text-s-fg">
      {variant === "headline" && (
        <div className="max-w-2xl text-center">
          <ScrambleText
            as="h2"
            text="SIGNAL OVER NOISE"
            className="s-display block font-s-mono text-[clamp(2rem,7vw,4.5rem)] tracking-tight"
          />
          <p className="mt-4 text-sm text-s-muted">Hover or tap the headline to run it again.</p>
        </div>
      )}
      {variant === "links" && (
        <nav
          aria-label="Demo"
          className="flex flex-wrap justify-center gap-2 font-s-mono text-sm tracking-widest uppercase"
        >
          {["Index", "Work", "Lab", "Contact"].map((l) => (
            <a
              key={l}
              href="#"
              onClick={(e) => e.preventDefault()}
              className="flex min-h-11 items-center rounded-s-sm px-3 underline-offset-4 s-focus hover:underline"
            >
              <ScrambleText text={l} speed={1.6} />
            </a>
          ))}
        </nav>
      )}
    </div>
  )
}

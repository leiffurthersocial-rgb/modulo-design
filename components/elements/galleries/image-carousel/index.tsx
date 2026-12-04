"use client"

/**
 * Image carousel — CSS scroll-snap with native momentum (perfect on iPad),
 * generated SVG artwork, thumbnails, and buttons/arrow keys for everyone else.
 * The current slide is tracked with IntersectionObserver; no autoplay.
 */
import { useEffect, useRef, useState, type KeyboardEvent } from "react"

const slides = [
  { title: "Dawn over the bay", hue: 24 },
  { title: "Salt flats", hue: 200 },
  { title: "Pine ridge", hue: 140 },
  { title: "Harbour lights", hue: 280 },
  { title: "Dune sea", hue: 40 },
]

function Art({ hue, i }: { hue: number; i: number }) {
  return (
    <svg
      viewBox="0 0 400 260"
      className="size-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`sky-${i}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={`hsl(${hue} 70% 82%)`} />
          <stop offset="1" stopColor={`hsl(${hue + 30} 70% 62%)`} />
        </linearGradient>
      </defs>
      <rect width="400" height="260" fill={`url(#sky-${i})`} />
      <circle cx={120 + i * 40} cy="90" r="34" fill={`hsl(${hue + 10} 90% 92%)`} />
      <path
        d={`M0 190 Q100 ${140 - i * 6} 200 180 T400 ${160 + i * 4} V260 H0Z`}
        fill={`hsl(${hue} 35% 35%)`}
      />
      <path d="M0 220 Q120 190 240 215 T400 205 V260 H0Z" fill={`hsl(${hue} 30% 22%)`} />
    </svg>
  )
}

export function ImageCarousel({
  peek = false,
  thumbs = true,
}: {
  peek?: boolean
  thumbs?: boolean
}) {
  const track = useRef<HTMLUListElement>(null)
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const root = track.current
    if (!root) return
    const io = new IntersectionObserver(
      (es) =>
        es.forEach(
          (e) => e.isIntersecting && setIndex(Number((e.target as HTMLElement).dataset.i)),
        ),
      { root, threshold: 0.6 },
    )
    for (const el of root.children) io.observe(el)
    return () => io.disconnect()
  }, [])

  const go = (i: number) => {
    const n = Math.max(0, Math.min(slides.length - 1, i))
    const el = track.current?.children[n] as HTMLElement | undefined
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    track.current?.scrollTo({
      left: (el?.offsetLeft ?? 0) - (track.current?.offsetLeft ?? 0) - (peek ? 24 : 0),
      behavior: smooth ? "smooth" : "auto",
    })
  }

  const onKey = (e: KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return
    e.preventDefault()
    e.stopPropagation()
    go(index + (e.key === "ArrowRight" ? 1 : -1))
  }

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Landscapes"
      onKeyDown={onKey}
      className="w-full"
    >
      <div className="relative">
        <ul
          ref={track}
          tabIndex={0}
          data-swipe-ignore
          className={`flex snap-x snap-mandatory [scrollbar-width:none] gap-3 overflow-x-auto overscroll-x-contain rounded-s-lg s-focus ${peek ? "scroll-px-6 px-6" : ""}`}
        >
          {slides.map((s, i) => (
            <li
              key={s.title}
              data-i={i}
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${slides.length}: ${s.title}`}
              className={`relative shrink-0 snap-start overflow-hidden rounded-s-lg ${peek ? "w-[82%]" : "w-full"}`}
            >
              <div className="aspect-[16/10]">
                <Art hue={s.hue} i={i} />
              </div>
              <p className="absolute bottom-3 left-3 rounded-s-sm bg-black/55 px-2 py-1 text-sm text-white">
                {s.title}
              </p>
            </li>
          ))}
        </ul>
        {[-1, 1].map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => go(index + d)}
            disabled={d < 0 ? index === 0 : index === slides.length - 1}
            aria-label={d < 0 ? "Previous image" : "Next image"}
            className={`absolute top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-s-surface/90 shadow-s s-focus backdrop-blur transition-opacity disabled:opacity-0 ${d < 0 ? "left-3" : "right-3"}`}
          >
            <span aria-hidden="true">{d < 0 ? "←" : "→"}</span>
          </button>
        ))}
      </div>
      {thumbs ? (
        <div
          className="mt-3 flex [scrollbar-width:none] gap-2 overflow-x-auto p-1"
          data-swipe-ignore
        >
          {slides.map((s, i) => (
            <button
              key={s.title}
              type="button"
              aria-label={`Show ${s.title}`}
              aria-current={i === index || undefined}
              onClick={() => go(i)}
              className={`h-12 w-16 shrink-0 overflow-hidden rounded-s-sm s-focus transition-opacity duration-s ${i === index ? "ring-2 ring-s-accent ring-offset-2 ring-offset-s-bg" : "opacity-60 hover:opacity-100"}`}
            >
              <Art hue={s.hue} i={i + 10} />
            </button>
          ))}
        </div>
      ) : (
        <p
          className="mt-3 text-center font-s-mono text-sm text-s-muted tabular-nums"
          aria-live="polite"
        >
          {index + 1} / {slides.length}
        </p>
      )}
    </section>
  )
}

export default function Demo({ variant = "thumbs" }: { variant?: string }) {
  return (
    <div className="grid min-h-full grid-cols-[minmax(0,1fr)] place-items-center p-6 font-s-body text-s-fg">
      <div className="w-full max-w-2xl">
        <ImageCarousel peek={variant === "peek"} thumbs={variant === "thumbs"} />
      </div>
    </div>
  )
}

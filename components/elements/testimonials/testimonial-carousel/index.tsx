"use client"

/**
 * Testimonial carousel — a scroll-snap track (native momentum and swipe on
 * iPad), prev/next buttons and dots kept in sync with an IntersectionObserver.
 * Arrow keys move slides when the carousel has focus. No autoplay.
 */
import { useEffect, useRef, useState, type KeyboardEvent } from "react"

const quotes = [
  {
    quote:
      "We replaced four tools with one and nobody on the team noticed — except the finance lead, who sent flowers.",
    name: "Mira Okafor",
    role: "COO, Fieldnote",
  },
  {
    quote: "The first product where onboarding felt like a conversation instead of a checklist.",
    name: "Tomás Lindqvist",
    role: "Head of Ops, Harbor & Pine",
  },
  {
    quote: "Support answered in six minutes. On a Sunday. In my language.",
    name: "Ana Petrova",
    role: "Founder, Small Batch",
  },
  {
    quote: "It is boring in the best possible way. It just works, every day.",
    name: "Kenji Arai",
    role: "CTO, Ninefold",
  },
]

export function TestimonialCarousel({ layout = "single" }: { layout?: "single" | "peek" }) {
  const track = useRef<HTMLUListElement>(null)
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const root = track.current
    if (!root) return
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries)
          if (e.isIntersecting) setIndex(Number((e.target as HTMLElement).dataset.index))
      },
      { root, threshold: 0.6 },
    )
    for (const el of root.children) io.observe(el)
    return () => io.disconnect()
  }, [])

  const go = (i: number) => {
    const n = (i + quotes.length) % quotes.length
    const el = track.current?.children[n] as HTMLElement | undefined
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (el && track.current)
      track.current.scrollTo({
        left: el.offsetLeft - track.current.offsetLeft,
        behavior: reduce ? "auto" : "smooth",
      })
  }

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault()
      e.stopPropagation()
      go(index + (e.key === "ArrowRight" ? 1 : -1))
    }
  }

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Customer stories"
      onKeyDown={onKey}
      className="w-full"
    >
      <ul
        ref={track}
        tabIndex={0}
        data-swipe-ignore
        aria-live="polite"
        className={`flex snap-x snap-mandatory [scrollbar-width:none] gap-4 overflow-x-auto overscroll-x-contain rounded-s-lg s-focus ${layout === "peek" ? "scroll-px-6 px-6" : ""}`}
      >
        {quotes.map((q, i) => (
          <li
            key={q.name}
            data-index={i}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${quotes.length}`}
            className={`shrink-0 snap-start ${layout === "peek" ? "w-[85%]" : "w-full"}`}
          >
            <figure className="flex h-full flex-col rounded-s-lg bg-s-surface p-8 s-line">
              <svg
                viewBox="0 0 32 24"
                className="size-8 text-s-accent"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M0 24V14C0 6 4 1 12 0l1 4c-4 1-6 4-6 8h5v12zm19 0V14c0-8 4-13 12-14l1 4c-4 1-6 4-6 8h5v12z" />
              </svg>
              <blockquote className="mt-4 font-s-display text-[clamp(1.25rem,3vw,1.75rem)] leading-snug">
                {q.quote}
              </blockquote>
              <figcaption className="mt-auto flex items-center gap-3 pt-6 text-sm">
                <span
                  aria-hidden="true"
                  className="grid size-10 place-items-center rounded-full bg-s-accent font-semibold text-s-accent-fg"
                >
                  {q.name
                    .split(" ")
                    .map((p) => p[0])
                    .join("")}
                </span>
                <span>
                  <span className="block font-semibold">{q.name}</span>
                  <span className="text-s-muted">{q.role}</span>
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-center justify-between gap-4">
        <div className="flex">
          {quotes.map((q, i) => (
            <button
              key={q.name}
              type="button"
              aria-label={`Go to story ${i + 1}`}
              aria-current={i === index || undefined}
              onClick={() => go(i)}
              className="group grid size-11 place-items-center rounded-full s-focus"
            >
              <span
                className={`block h-2 rounded-full transition-all duration-s ${i === index ? "w-6 bg-s-accent" : "w-2 bg-s-border group-hover:bg-s-muted"}`}
              />
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          {[-1, 1].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => go(index + d)}
              className="s-btn s-btn-secondary !w-11 !px-0"
              aria-label={d < 0 ? "Previous story" : "Next story"}
            >
              <span aria-hidden="true">{d < 0 ? "←" : "→"}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Demo({ variant = "single" }: { variant?: string }) {
  return (
    <div className="grid min-h-full grid-cols-[minmax(0,1fr)] place-items-center p-6 font-s-body text-s-fg sm:p-10">
      <div className="w-full max-w-2xl">
        <TestimonialCarousel layout={variant as "single" | "peek"} />
      </div>
    </div>
  )
}

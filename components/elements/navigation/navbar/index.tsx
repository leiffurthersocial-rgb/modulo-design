"use client"

/**
 * Navbar — container-query responsive: inline links when there is room, a
 * disclosure menu (real button + aria-expanded, Esc to close) when there is not.
 * The active indicator slides between links (transform only).
 */
import { useEffect, useRef, useState } from "react"

const links = ["Product", "Pricing", "Journal", "Support"]

export function Navbar({
  variant = "solid",
  brand = "Northwind",
}: {
  variant?: "solid" | "floating" | "underline"
  brand?: string
}) {
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState(false)
  const listRef = useRef<HTMLUListElement>(null)
  const [bar, setBar] = useState({ x: 0, w: 0 })

  useEffect(() => {
    const measure = () => {
      const el = listRef.current?.children[active] as HTMLElement | undefined
      if (el) setBar({ x: el.offsetLeft, w: el.offsetWidth })
    }
    measure()
    const ro = new ResizeObserver(measure)
    if (listRef.current) ro.observe(listRef.current)
    return () => ro.disconnect()
  }, [active])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  const shell =
    variant === "floating"
      ? "mx-auto mt-4 w-[calc(100%-2rem)] max-w-4xl rounded-full s-line bg-s-surface/80 shadow-s backdrop-blur-md px-3"
      : "border-b-[length:max(1px,var(--s-border-width))] border-s-border bg-s-bg/85 backdrop-blur-md px-[clamp(1rem,4cqw,2rem)]"

  return (
    <header className="@container sticky top-0 z-10">
      <nav aria-label="Main" className={shell}>
        <div className="flex h-16 items-center gap-4">
          <a
            href="#"
            className="flex min-h-11 items-center gap-2 rounded-s-sm font-s-display text-lg font-bold s-focus"
          >
            <span aria-hidden="true" className="size-6 rounded-s-sm bg-s-accent" />
            {brand}
          </a>

          <ul ref={listRef} className="relative ml-auto hidden items-center @2xl:flex">
            {links.map((l, i) => (
              <li key={l}>
                <a
                  href="#"
                  aria-current={i === active ? "page" : undefined}
                  onClick={(e) => {
                    e.preventDefault()
                    setActive(i)
                  }}
                  className={`relative z-10 flex min-h-11 items-center rounded-s-btn px-4 text-sm font-medium s-focus transition-colors duration-s ${
                    i === active ? "text-s-fg" : "text-s-muted hover:text-s-fg"
                  } ${variant !== "underline" && i === active ? "text-s-accent-fg" : ""}`}
                >
                  {l}
                </a>
              </li>
            ))}
            <span
              aria-hidden="true"
              style={{ transform: `translateX(${bar.x}px)`, width: bar.w }}
              className={`absolute left-0 transition-[transform,width] duration-s ease-s ${
                variant === "underline"
                  ? "bottom-0 h-0.5 bg-s-accent"
                  : "inset-y-1 rounded-s-btn bg-s-accent"
              }`}
            />
          </ul>

          <a href="#" className="s-btn s-btn-primary ml-2 hidden !min-h-10 @2xl:inline-flex">
            Get started
          </a>

          <button
            type="button"
            aria-expanded={open}
            aria-controls="navbar-menu"
            onClick={() => setOpen((o) => !o)}
            className="ml-auto grid size-11 place-items-center rounded-s-btn s-focus @2xl:hidden"
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <svg
              viewBox="0 0 24 24"
              className="size-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>

        <div id="navbar-menu" hidden={!open} className="pb-4 @2xl:hidden">
          <ul className="grid gap-1">
            {links.map((l, i) => (
              <li key={l}>
                <a
                  href="#"
                  aria-current={i === active ? "page" : undefined}
                  onClick={(e) => {
                    e.preventDefault()
                    setActive(i)
                    setOpen(false)
                  }}
                  className="flex min-h-11 items-center rounded-s-btn px-3 font-medium s-focus aria-[current=page]:bg-s-surface-2"
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>
          <a href="#" className="s-btn s-btn-primary mt-3 w-full">
            Get started
          </a>
        </div>
      </nav>
    </header>
  )
}

export default function Demo({ variant = "solid" }: { variant?: string }) {
  return (
    <div className="min-h-full bg-s-bg-alt font-s-body text-s-fg">
      <Navbar variant={variant as "solid" | "floating" | "underline"} />
      <div className="mx-auto grid max-w-4xl gap-3 p-8" aria-hidden="true">
        <div className="h-8 w-2/3 rounded-s bg-s-surface-2" />
        <div className="h-4 w-full rounded-s bg-s-surface-2" />
        <div className="h-4 w-5/6 rounded-s bg-s-surface-2" />
      </div>
    </div>
  )
}

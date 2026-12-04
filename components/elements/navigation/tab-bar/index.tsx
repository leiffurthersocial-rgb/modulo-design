"use client"

/**
 * Tab bar — the WAI-ARIA tabs pattern: roving tabindex, ←/→/Home/End, and a
 * sliding indicator. Tap and swipe both work; the strip scrolls horizontally on
 * narrow screens instead of wrapping.
 */
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react"

const tabs = [
  {
    id: "overview",
    label: "Overview",
    body: "A calm summary of everything that matters this week.",
  },
  {
    id: "activity",
    label: "Activity",
    body: "Twelve changes since Monday, three need your review.",
  },
  { id: "files", label: "Files", body: "48 files, 2.1 GB. The newest was added an hour ago." },
  { id: "settings", label: "Settings", body: "Notifications, members, and danger-zone actions." },
]

export function TabBar({
  variant = "underline",
}: {
  variant?: "underline" | "pill" | "segmented"
}) {
  const [active, setActive] = useState(0)
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const [bar, setBar] = useState({ x: 0, w: 0 })
  const base = useId()

  useEffect(() => {
    const measure = () => {
      const el = refs.current[active]
      if (el) setBar({ x: el.offsetLeft, w: el.offsetWidth })
    }
    measure()
    window.addEventListener("resize", measure)
    return () => window.removeEventListener("resize", measure)
  }, [active])

  const onKey = (e: KeyboardEvent) => {
    const last = tabs.length - 1
    const next =
      e.key === "ArrowRight"
        ? active === last
          ? 0
          : active + 1
        : e.key === "ArrowLeft"
          ? active === 0
            ? last
            : active - 1
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? last
              : null
    if (next === null) return
    e.preventDefault()
    e.stopPropagation()
    setActive(next)
    refs.current[next]?.focus()
  }

  const list =
    variant === "segmented"
      ? "rounded-s-btn bg-s-surface-2 p-1 s-line"
      : variant === "pill"
        ? "gap-1"
        : "border-b-[length:max(1px,var(--s-border-width))] border-s-border"

  return (
    <div className="w-full max-w-xl">
      <div className="[scrollbar-width:none] overflow-x-auto" data-swipe-ignore>
        <div
          role="tablist"
          aria-label="Project"
          onKeyDown={onKey}
          className={`relative inline-flex min-w-full ${list}`}
        >
          {tabs.map((t, i) => (
            <button
              key={t.id}
              ref={(el) => {
                refs.current[i] = el
              }}
              id={`${base}-tab-${t.id}`}
              role="tab"
              type="button"
              aria-selected={i === active}
              aria-controls={`${base}-panel-${t.id}`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              className={`relative z-10 flex min-h-11 flex-1 items-center justify-center rounded-s-btn px-4 text-sm font-medium whitespace-nowrap s-focus transition-colors duration-s ${
                i === active
                  ? variant === "pill"
                    ? "text-s-accent-fg"
                    : "text-s-fg"
                  : "text-s-muted hover:text-s-fg"
              }`}
            >
              {t.label}
            </button>
          ))}
          <span
            aria-hidden="true"
            style={{ transform: `translateX(${bar.x}px)`, width: bar.w }}
            className={`absolute left-0 transition-[transform,width] duration-s ease-s ${
              variant === "underline"
                ? "-bottom-px h-0.5 bg-s-accent"
                : variant === "pill"
                  ? "inset-y-0 rounded-s-btn bg-s-accent"
                  : "inset-y-1 rounded-[calc(var(--s-radius-btn)-2px)] bg-s-surface shadow-s-sm"
            }`}
          />
        </div>
      </div>
      {tabs.map((t, i) => (
        <div
          key={t.id}
          id={`${base}-panel-${t.id}`}
          role="tabpanel"
          aria-labelledby={`${base}-tab-${t.id}`}
          hidden={i !== active}
          tabIndex={0}
          className="mt-4 rounded-s-lg bg-s-surface p-6 s-focus s-line"
        >
          <h3 className="font-s-display text-xl font-semibold">{t.label}</h3>
          <p className="mt-2 text-s-muted">{t.body}</p>
        </div>
      ))}
    </div>
  )
}

export default function Demo({ variant = "underline" }: { variant?: string }) {
  return (
    <div className="grid min-h-full grid-cols-[minmax(0,1fr)] place-items-center p-6 font-s-body text-s-fg sm:p-10">
      <TabBar variant={variant as "underline" | "pill" | "segmented"} />
    </div>
  )
}

"use client"

/**
 * Breadcrumbs — a <nav> with an ordered list and aria-current on the last item.
 * On narrow containers the middle crumbs collapse behind a "…" button.
 */
import { useState } from "react"

const trail = ["Home", "Collections", "Lighting", "Pendants", "Halo Pendant"]

export function Breadcrumbs({
  items = trail,
  separator = "slash",
}: {
  items?: string[]
  separator?: "slash" | "chevron" | "dot"
}) {
  const [expanded, setExpanded] = useState(false)
  const sep = { slash: "/", chevron: "›", dot: "·" }[separator]
  const collapsible = items.length > 3

  return (
    <nav aria-label="Breadcrumb" className="@container">
      <ol className="flex flex-wrap items-center gap-x-1 text-sm">
        {items.map((item, i) => {
          const last = i === items.length - 1
          const middle = i > 0 && i < items.length - 2
          const hide = collapsible && middle && !expanded
          return (
            <li key={item} className={`items-center gap-1 ${hide ? "hidden @lg:flex" : "flex"}`}>
              {last ? (
                <span
                  aria-current="page"
                  className="flex min-h-11 items-center px-1 font-semibold text-s-fg"
                >
                  {item}
                </span>
              ) : (
                <a
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  className="flex min-h-11 items-center rounded-s-sm px-1 text-s-muted underline-offset-4 s-focus hover:text-s-fg hover:underline"
                >
                  {item}
                </a>
              )}
              {!last && (
                <span aria-hidden="true" className="text-s-muted/60">
                  {sep}
                </span>
              )}
              {i === 0 && collapsible && !expanded && (
                <span className="flex items-center gap-1 @lg:hidden">
                  <button
                    type="button"
                    onClick={() => setExpanded(true)}
                    className="grid min-h-11 min-w-11 place-items-center rounded-s-sm text-s-muted s-focus hover:text-s-fg"
                  >
                    <span aria-hidden="true">…</span>
                    <span className="sr-only">Show {items.length - 3} hidden levels</span>
                  </button>
                  <span aria-hidden="true" className="text-s-muted/60">
                    {sep}
                  </span>
                </span>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

export default function Demo({ variant = "slash" }: { variant?: string }) {
  return (
    <div className="grid min-h-full grid-cols-[minmax(0,1fr)] place-items-center p-6 font-s-body text-s-fg">
      <div className="w-full max-w-2xl rounded-s-lg bg-s-surface px-5 py-3 s-line">
        <Breadcrumbs separator={variant as "slash" | "chevron" | "dot"} />
      </div>
    </div>
  )
}

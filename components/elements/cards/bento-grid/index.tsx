"use client"

/**
 * Bento grid — asymmetric tiles on a 6-column container-query grid that
 * collapses to one column. Tiles are links with a lift on hover and press.
 */
import type { ReactNode } from "react"

function Tile({
  className = "",
  tone = "bg-s-surface",
  children,
  href = "#",
}: {
  className?: string
  /** Background + text colour classes. */
  tone?: string
  children: ReactNode
  href?: string
}) {
  return (
    <a
      href={href}
      onClick={(e) => e.preventDefault()}
      className={`group relative flex flex-col overflow-hidden rounded-s-lg p-6 shadow-s-sm s-focus transition-[transform,box-shadow] duration-s ease-s s-line hover:-translate-y-1 hover:shadow-s-lg active:translate-y-0 active:scale-[0.99] motion-reduce:hover:translate-y-0 ${tone} ${className}`}
    >
      {children}
    </a>
  )
}

export function BentoGrid({ layout = "classic" }: { layout?: "classic" | "feature" }) {
  const big =
    layout === "feature" ? "@xl:col-span-6 @xl:row-span-1" : "@xl:col-span-4 @xl:row-span-2"
  return (
    <div className="@container w-full">
      <div className="grid gap-4 @xl:auto-rows-[11rem] @xl:grid-cols-6">
        <Tile className={`${big} min-h-56`} tone="bg-s-accent text-s-accent-fg">
          <p className="text-sm font-semibold opacity-80">Analytics</p>
          <h3 className="mt-2 max-w-xs font-s-display text-3xl font-bold">
            See every visit, not every visitor.
          </h3>
          <svg viewBox="0 0 300 80" className="mt-auto w-full pt-4" aria-hidden="true">
            <path
              d="M0 70 L40 55 L80 60 L120 35 L160 42 L200 20 L240 28 L300 5"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinejoin="round"
            />
          </svg>
        </Tile>
        <Tile className="@xl:col-span-2">
          <p className="font-s-display text-4xl font-bold tabular-nums">99.98%</p>
          <p className="mt-auto text-sm text-s-muted">Uptime, last 12 months</p>
        </Tile>
        <Tile className="@xl:col-span-2">
          <h3 className="font-semibold">Privacy first</h3>
          <p className="mt-1 text-sm text-s-muted">No cookies. No banners. No guilt.</p>
          <span
            aria-hidden="true"
            className="mt-auto self-end text-2xl transition-transform duration-s group-hover:translate-x-1"
          >
            →
          </span>
        </Tile>
        <Tile className="@xl:col-span-3">
          <h3 className="font-semibold">Works where you work</h3>
          <ul className="mt-auto flex flex-wrap gap-2" aria-label="Integrations">
            {["Docs", "Chat", "Sheets", "Mail"].map((x) => (
              <li key={x} className="rounded-s-btn bg-s-surface-2 px-3 py-1 text-sm">
                {x}
              </li>
            ))}
          </ul>
        </Tile>
        <Tile className="@xl:col-span-3" tone="bg-s-surface-2">
          <h3 className="font-semibold">Made in Lisbon</h3>
          <p className="mt-1 text-sm text-s-muted">A team of nine, funded by customers.</p>
        </Tile>
      </div>
    </div>
  )
}

export default function Demo({ variant = "classic" }: { variant?: string }) {
  return (
    <div className="grid min-h-full grid-cols-[minmax(0,1fr)] place-items-center p-6 font-s-body text-s-fg sm:p-10">
      <div className="w-full max-w-4xl">
        <BentoGrid layout={variant as "classic" | "feature"} />
      </div>
    </div>
  )
}

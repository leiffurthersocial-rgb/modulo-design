"use client"

import Link from "next/link"
import { useFavorites } from "@/lib/favorites"
import { getStyle } from "@/lib/registry/styles"
import { getElement } from "@/lib/registry/elements"
import { getShowcase } from "@/lib/registry/showcases"
import { StyleCard } from "@/components/cards/style-card"
import { ElementCard } from "@/components/cards/element-card"
import { ShowcaseCard } from "@/components/cards/showcase-card"

/** Favourites from localStorage, grouped by kind. */
export function CollectionsView() {
  const { favorites, clear } = useFavorites()
  const ids = (kind: string) =>
    favorites.filter((f) => f.startsWith(`${kind}:`)).map((f) => f.slice(kind.length + 1))
  const savedStyles = ids("style")
    .map(getStyle)
    .filter((s) => s !== undefined)
  const savedElements = ids("element")
    .map(getElement)
    .filter((e) => e !== undefined)
  const savedShowcases = ids("showcase")
    .map(getShowcase)
    .filter((s) => s !== undefined)

  if (favorites.length === 0) {
    return (
      <div className="m-container">
        <div className="rounded-3xl border border-dashed border-line-2 p-10 text-center md:p-16">
          <p className="text-xl font-medium">Nothing saved yet.</p>
          <p className="mx-auto mt-2 max-w-md text-ink-2">
            Tap the heart on any style or element to keep it here. Your collection stays on this
            device — no account needed.
          </p>
          <div className="mt-6 flex justify-center gap-2">
            <Link href="/styles" className="m-btn m-btn-primary">
              Browse styles
            </Link>
            <Link href="/elements" className="m-btn">
              Browse elements
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="m-container space-y-14">
      {savedStyles.length > 0 && (
        <Group title="Styles" count={savedStyles.length}>
          {savedStyles.map((s, i) => (
            <li key={s.slug}>
              <StyleCard style={s} index={i} />
            </li>
          ))}
        </Group>
      )}
      {savedElements.length > 0 && (
        <Group title="Elements" count={savedElements.length}>
          {savedElements.map((e) => (
            <li key={e.slug}>
              <ElementCard element={e} />
            </li>
          ))}
        </Group>
      )}
      {savedShowcases.length > 0 && (
        <Group title="Showcases" count={savedShowcases.length}>
          {savedShowcases.map((s, i) => (
            <li key={s.slug}>
              <ShowcaseCard showcase={s} index={i} />
            </li>
          ))}
        </Group>
      )}
      <button
        type="button"
        className="m-btn"
        onClick={() => window.confirm("Clear your whole collection?") && clear()}
      >
        Clear collection
      </button>
    </div>
  )
}

function Group({
  title,
  count,
  children,
}: {
  title: string
  count: number
  children: React.ReactNode
}) {
  return (
    <section aria-label={title}>
      <div className="mb-4 flex items-end justify-between border-b border-line pb-3">
        <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
        <span className="m-meta">{count} saved</span>
      </div>
      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{children}</ul>
    </section>
  )
}

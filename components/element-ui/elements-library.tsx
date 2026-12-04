"use client"

import Fuse from "fuse.js"
import { useMemo } from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { categories, elements } from "@/lib/registry/elements"
import { DEFAULT_STYLE, isReadyStyle, readyStyles } from "@/lib/registry/styles"
import type { Complexity } from "@/lib/registry/types"
import { ElementCard } from "@/components/cards/element-card"
import { Icon } from "@/components/ui/icons"

/**
 * The element library with search + filters. All filter state lives in the URL
 * (`?q=&category=&style=&animated=1&touch=1&complexity=2`) so every view is shareable.
 * Rendered inside <Suspense> (search params are request-time data).
 */
export function ElementsLibrary() {
  const params = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()

  const q = params.get("q") ?? ""
  const category = params.get("category")
  const styleParam = params.get("style")
  const style = isReadyStyle(styleParam) ? styleParam : DEFAULT_STYLE
  const animated = params.get("animated") === "1"
  const touch = params.get("touch") === "1"
  const complexity = Number(params.get("complexity")) as Complexity | 0

  const set = (patch: Record<string, string | null>) => {
    const next = new URLSearchParams(params)
    for (const [k, v] of Object.entries(patch)) {
      if (v == null || v === "") next.delete(k)
      else next.set(k, v)
    }
    const qs = next.toString()
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false })
  }

  const fuse = useMemo(
    () =>
      new Fuse(elements, {
        keys: [{ name: "name", weight: 3 }, "tags", "description", "category"],
        threshold: 0.35,
        ignoreLocation: true,
      }),
    [],
  )

  const results = useMemo(() => {
    const base = q.trim() ? fuse.search(q.trim()).map((r) => r.item) : elements
    return base.filter(
      (e) =>
        (!category || e.category === category) &&
        (!animated || e.animated) &&
        (!touch || e.touch) &&
        (!complexity || e.complexity === complexity) &&
        (e.styles === "all" || e.styles.includes(style)),
    )
  }, [q, fuse, category, animated, touch, complexity, style])

  const counts = useMemo(() => {
    const m = new Map<string, number>()
    for (const e of elements) m.set(e.category, (m.get(e.category) ?? 0) + 1)
    return m
  }, [])

  return (
    <div className="m-container">
      <div className="sticky top-[calc(var(--m-header-h)+env(safe-area-inset-top))] z-20 -mx-[var(--m-gutter)] border-b border-line bg-canvas/90 px-[var(--m-gutter)] py-3 backdrop-blur-md">
        <div className="flex flex-wrap items-center gap-2">
          <label className="relative min-w-0 flex-1 basis-60">
            <span className="sr-only">Search elements</span>
            <Icon
              name="search"
              size={16}
              className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-ink-3"
            />
            <input
              type="search"
              defaultValue={q}
              onChange={(e) => set({ q: e.target.value })}
              placeholder={`Search ${elements.length} elements…`}
              className="h-11 w-full rounded-full border border-line bg-panel pr-4 pl-9 text-sm outline-none focus:border-line-2"
              enterKeyHint="search"
            />
          </label>
          <label className="relative">
            <span className="sr-only">Preview style</span>
            <select
              value={style}
              onChange={(e) =>
                set({ style: e.target.value === DEFAULT_STYLE ? null : e.target.value })
              }
              className="h-11 appearance-none rounded-full border border-line bg-panel pr-8 pl-4 text-sm"
            >
              {readyStyles.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.name}
                </option>
              ))}
            </select>
            <Icon
              name="chevronDown"
              size={14}
              className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-ink-3"
            />
          </label>
          <button
            type="button"
            className="m-chip h-11"
            aria-pressed={animated}
            onClick={() => set({ animated: animated ? null : "1" })}
          >
            Animated
          </button>
          <button
            type="button"
            className="m-chip h-11"
            aria-pressed={touch}
            onClick={() => set({ touch: touch ? null : "1" })}
          >
            Works with touch
          </button>
          <div role="group" aria-label="Complexity" className="flex gap-1">
            {([1, 2, 3] as const).map((c) => (
              <button
                key={c}
                type="button"
                className="m-chip h-11"
                aria-pressed={complexity === c}
                onClick={() => set({ complexity: complexity === c ? null : String(c) })}
              >
                {["Simple", "Moderate", "Advanced"][c - 1]}
              </button>
            ))}
          </div>
        </div>
        <div
          role="group"
          aria-label="Category"
          className="-mx-1 mt-2 flex [scrollbar-width:none] gap-1.5 overflow-x-auto px-1 pb-1"
        >
          <button
            type="button"
            className="m-chip"
            aria-pressed={!category}
            onClick={() => set({ category: null })}
          >
            All <span className="m-meta">{elements.length}</span>
          </button>
          {categories.map((c) => (
            <button
              key={c.slug}
              type="button"
              className="m-chip"
              aria-pressed={category === c.slug}
              onClick={() => set({ category: category === c.slug ? null : c.slug })}
            >
              {c.name} <span className="m-meta">{counts.get(c.slug) ?? 0}</span>
            </button>
          ))}
        </div>
      </div>

      <p className="m-meta mt-6" aria-live="polite">
        {results.length} {results.length === 1 ? "element" : "elements"}
      </p>
      {results.length > 0 ? (
        <ul className="mt-3 grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          {results.map((e) => (
            <li
              key={e.slug}
              // Off-screen cards skip layout and paint; the padding keeps focus rings unclipped.
              className="-m-1 p-1 [contain-intrinsic-size:auto_20rem] [content-visibility:auto]"
            >
              <ElementCard element={e} style={style} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-3 rounded-2xl border border-dashed border-line-2 p-12 text-center">
          <p className="font-medium">No elements match these filters.</p>
          <button
            type="button"
            className="m-btn mt-4"
            onClick={() => router.replace(pathname, { scroll: false })}
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  )
}

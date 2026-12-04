"use client"

import Link from "next/link"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { StyleMini } from "./style-mini"
import {
  DEFAULT_STYLE,
  cycleStyle,
  getStyle,
  isReadyStyle,
  readyStyles,
} from "@/lib/registry/styles"
import { useHotkeys } from "@/lib/hotkeys"
import { Icon } from "@/components/ui/icons"

/** Two styles side by side; state lives in `?a=&b=` so comparisons are shareable. */
export function CompareView() {
  const params = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()
  const pa = params.get("a")
  const a = isReadyStyle(pa) ? pa : DEFAULT_STYLE
  const pb = params.get("b")
  const b = isReadyStyle(pb) && pb !== a ? pb : cycleStyle(a, 1)

  const set = (next: { a?: string; b?: string }) =>
    router.replace(`${pathname}?a=${next.a ?? a}&b=${next.b ?? b}`, { scroll: false })

  useHotkeys({
    ArrowLeft: () => set({ b: cycleStyle(b, -1) === a ? cycleStyle(a, -1) : cycleStyle(b, -1) }),
    ArrowRight: () => set({ b: cycleStyle(b, 1) === a ? cycleStyle(a, 1) : cycleStyle(b, 1) }),
  })

  return (
    <div className="m-container">
      <div className="grid gap-4 md:grid-cols-2">
        {(
          [
            ["a", a],
            ["b", b],
          ] as const
        ).map(([side, slug]) => (
          <figure key={side} className="m-card overflow-hidden">
            <figcaption className="flex items-center gap-2 border-b border-line px-3 py-2">
              <span className="m-meta w-5 uppercase">{side}</span>
              <label className="relative flex-1">
                <span className="sr-only">Style {side.toUpperCase()}</span>
                <select
                  value={slug}
                  onChange={(e) => set({ [side]: e.target.value })}
                  className="h-10 w-full appearance-none rounded-full bg-transparent pr-8 pl-2 text-sm font-medium hover:bg-panel-2"
                >
                  {readyStyles.map((s) => (
                    <option
                      key={s.slug}
                      value={s.slug}
                      disabled={s.slug === (side === "a" ? b : a)}
                    >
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
              <Link
                href={`/styles/${slug}`}
                className="m-icon-btn"
                aria-label={`Open ${getStyle(slug)?.name}`}
              >
                <Icon name="arrowRight" size={16} />
              </Link>
            </figcaption>
            <StyleMini slug={slug} className="aspect-[4/3]" />
          </figure>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <button type="button" className="m-btn" onClick={() => set({ a: b, b: a })}>
          <Icon name="refresh" size={16} /> Swap sides
        </button>
        <p className="m-meta m-kbd-hint">← → change the right-hand style</p>
      </div>
    </div>
  )
}

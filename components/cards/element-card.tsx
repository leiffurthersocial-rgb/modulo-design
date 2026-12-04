"use client"

import Link from "next/link"
import { useState } from "react"
import type { ElementEntry } from "@/lib/registry/types"
import { elementHref, getCategory } from "@/lib/registry/elements"
import { DEFAULT_STYLE } from "@/lib/registry/styles"
import { Icon } from "@/components/ui/icons"
import { FavoriteButton } from "./favorite-button"

/**
 * Lightweight poster that becomes a live iframe preview on hover (mouse) or on
 * tap of the play button (touch). Heavy previews only load when asked for.
 */
export function ElementCard({
  element,
  style = DEFAULT_STYLE,
}: {
  element: ElementEntry
  style?: string
}) {
  const [live, setLive] = useState(false)
  const category = getCategory(element.category)
  const href = elementHref(element)

  return (
    <article className="m-card group flex flex-col overflow-hidden">
      <div
        className="relative aspect-[4/3] overflow-hidden border-b border-line bg-panel-2"
        onPointerEnter={(e) => e.pointerType === "mouse" && setLive(true)}
      >
        {live ? (
          <iframe
            src={`/preview/${element.slug}?style=${style}`}
            title={`${element.name} preview`}
            loading="lazy"
            className="pointer-events-auto absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setLive(true)}
            className="m-lattice absolute inset-0 grid place-items-center text-ink-3"
            aria-label={`Load live preview of ${element.name}`}
          >
            <span className="flex flex-col items-center gap-2">
              <span className="grid size-11 place-items-center rounded-full border border-line-2 bg-panel text-ink">
                <Icon name="sparkle" size={18} />
              </span>
              <span className="m-meta">Tap for live preview</span>
            </span>
          </button>
        )}
      </div>
      <Link href={href} className="flex flex-1 items-start gap-3 p-4 pr-14">
        <div className="min-w-0">
          <p className="m-meta">{category?.name}</p>
          <h3 className="mt-1 font-semibold tracking-tight">{element.name}</h3>
          <p className="mt-1 line-clamp-2 text-sm text-ink-2">{element.description}</p>
          <p className="mt-3 flex flex-wrap gap-1.5">
            {element.animated && <Tag>Animated</Tag>}
            {element.touch && <Tag>Touch</Tag>}
            <Tag>{["", "Simple", "Moderate", "Advanced"][element.complexity]}</Tag>
            {element.variants.length > 1 && <Tag>{element.variants.length} variants</Tag>}
          </p>
        </div>
      </Link>
      <FavoriteButton
        id={`element:${element.slug}`}
        label={element.name}
        className="absolute right-2 bottom-3"
      />
    </article>
  )
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-line px-2 py-0.5 text-[0.6875rem] text-ink-3">
      {children}
    </span>
  )
}

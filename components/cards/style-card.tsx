import Link from "next/link"
import type { StyleEntry } from "@/lib/registry/types"
import { StyleMini } from "@/components/styles/style-mini"
import { FavoriteButton } from "./favorite-button"

export function StyleCard({ style, index }: { style: StyleEntry; index: number }) {
  return (
    <article className="m-card group overflow-hidden">
      <Link href={`/styles/${style.slug}`} className="block focus-visible:outline-offset-[-2px]">
        <StyleMini
          slug={style.slug}
          className="aspect-[16/10] border-b border-line transition-transform duration-300 ease-spring"
        />
        <div className="flex items-start gap-3 p-4 pr-14">
          <span className="m-meta pt-0.5">{String(index + 1).padStart(2, "0")}</span>
          <div className="min-w-0">
            <h3 className="font-semibold tracking-tight">{style.name}</h3>
            <p className="mt-1 line-clamp-2 text-sm text-ink-2">{style.tagline}</p>
          </div>
        </div>
      </Link>
      <FavoriteButton
        id={`style:${style.slug}`}
        label={style.name}
        className="absolute right-2 bottom-3"
      />
    </article>
  )
}

/** Planned styles: a swatch poster — no tokens exist yet. */
export function PlannedStyleCard({ style }: { style: StyleEntry }) {
  return (
    <Link href={`/styles/${style.slug}`} className="m-card flex items-center gap-3 p-3 pr-4">
      <span
        className="grid size-10 shrink-0 grid-cols-2 overflow-hidden rounded-lg ring-1 ring-line"
        aria-hidden="true"
      >
        {style.swatches.map((c) => (
          <span key={c} style={{ background: c }} />
        ))}
      </span>
      <span className="min-w-0">
        <span className="block truncate text-sm font-medium">{style.name}</span>
        <span className="m-meta block truncate">{style.era}</span>
      </span>
    </Link>
  )
}

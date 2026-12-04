"use client"

import Link from "next/link"
import { Suspense } from "react"
import { useSelectedLayoutSegment } from "next/navigation"
import { getStyle } from "@/lib/registry/styles"
import { FavoriteButton } from "@/components/cards/favorite-button"
import { StylePageViewer } from "./style-page-viewer"

/**
 * Header + live viewer for `/styles/<slug>`, rendered by the `styles` layout so
 * the viewer's iframe persists while the route moves between styles.
 */
export function StyleDetailChrome() {
  const slug = useSelectedLayoutSegment()
  const style = getStyle(slug)
  if (!style) return null
  const ready = style.status === "ready"

  return (
    <div>
      <header className="m-container pt-8 md:pt-12">
        <nav aria-label="Breadcrumb" className="m-meta flex items-center gap-2">
          <Link href="/styles" className="hover:text-ink">
            Styles
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{style.name}</span>
        </nav>
        <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <p className="m-meta">{style.era}</p>
            <h1 className="mt-2 text-[clamp(2.25rem,5.5vw,4.5rem)] leading-[0.95] font-semibold tracking-[-0.04em] text-balance">
              {style.name}
            </h1>
            <p className="mt-3 text-lg text-pretty text-ink-2">{style.tagline}</p>
          </div>
          <div className="flex items-center gap-1">
            <FavoriteButton id={`style:${style.slug}`} label={style.name} />
            {ready && (
              <span className="m-meta m-kbd-hint hidden lg:inline">
                ← → styles · ⇧← → compare side · C compare · F fullscreen
              </span>
            )}
          </div>
        </div>
      </header>
      {ready && (
        <section aria-label={`Lumen sample site in ${style.name}`} className="m-container mt-6">
          <Suspense
            fallback={
              <div
                className="rounded-2xl border border-line bg-panel"
                style={{ height: "calc(min(78vh, 60rem) + 3.25rem)" }}
              />
            }
          >
            <StylePageViewer slug={style.slug} />
          </Suspense>
        </section>
      )}
    </div>
  )
}

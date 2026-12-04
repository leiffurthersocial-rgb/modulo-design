"use client"

import { useState } from "react"
import { useSearchParams } from "next/navigation"
import { PreviewFrame, VIEWPORTS, type ViewportId } from "@/components/preview/preview-frame"
import { DEFAULT_STYLE, isReadyStyle } from "@/lib/registry/styles"
import type { ElementVariant } from "@/lib/registry/types"

type Props = {
  slug: string
  name: string
  variants: ElementVariant[]
  height: number
  hotkeys?: boolean
  syncUrl?: boolean
  initialStyle?: string
  initialVariant?: string
  initialViewport?: ViewportId
}

/** An element's live preview with style + variant state. */
export function ElementPreview({
  slug,
  name,
  variants,
  height,
  hotkeys = false,
  syncUrl = false,
  initialStyle = DEFAULT_STYLE,
  initialVariant,
  initialViewport,
}: Props) {
  const [style, setStyle] = useState(initialStyle)
  const [variant, setVariant] = useState(initialVariant ?? variants[0]?.id ?? "")
  return (
    <PreviewFrame
      path={`/preview/${slug}`}
      title={name}
      style={style}
      onStyleChange={setStyle}
      variants={variants}
      variant={variant}
      onVariantChange={setVariant}
      height={height}
      hotkeys={hotkeys}
      syncUrl={syncUrl}
      initialViewport={initialViewport}
    />
  )
}

/**
 * Same, seeded from `?style=&variant=&viewport=` so any state is a shareable URL.
 * Must be rendered inside <Suspense> (search params are request-time data).
 */
export function ElementPreviewFromUrl(
  props: Omit<Props, "initialStyle" | "initialVariant" | "initialViewport">,
) {
  const params = useSearchParams()
  const s = params.get("style")
  const v = params.get("variant")
  const vp = params.get("viewport")
  return (
    <ElementPreview
      {...props}
      syncUrl
      initialStyle={isReadyStyle(s) ? s : DEFAULT_STYLE}
      initialVariant={v && props.variants.some((x) => x.id === v) ? v : undefined}
      initialViewport={vp && vp in VIEWPORTS ? (vp as ViewportId) : undefined}
    />
  )
}

"use client"

import { use, useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import { elementLoaders } from "@/lib/registry/element-loaders"
import { isModuloMessage, type ParentToPreview } from "@/lib/preview-protocol"

type Mod = Awaited<ReturnType<NonNullable<(typeof elementLoaders)[string]>>>
const modules = new Map<string, Promise<Mod>>()

function load(slug: string): Promise<Mod> {
  let p = modules.get(slug)
  if (!p) {
    p = elementLoaders[slug]!()
    modules.set(slug, p)
  }
  return p
}

/** Renders one element demo inside the isolated preview document. */
export function ElementStage({ slug, variants }: { slug: string; variants: string[] }) {
  const params = useSearchParams()
  const fromUrl = params.get("variant")
  const [variant, setVariant] = useState(
    fromUrl && variants.includes(fromUrl) ? fromUrl : (variants[0] ?? ""),
  )

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== window.location.origin || !isModuloMessage<ParentToPreview>(e.data)) return
      if (e.data.type === "set-variant" && variants.includes(e.data.variant))
        setVariant(e.data.variant)
    }
    window.addEventListener("message", onMessage)
    return () => window.removeEventListener("message", onMessage)
  }, [variants])

  const { default: Demo } = use(load(slug))
  return (
    // A single auto grid row stretches, so demos using `min-h-full` fill the frame.
    <div className="grid min-h-dvh grid-cols-[minmax(0,1fr)]">
      <Demo variant={variant} />
    </div>
  )
}

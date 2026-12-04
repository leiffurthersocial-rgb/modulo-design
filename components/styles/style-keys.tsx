"use client"

import { useRouter } from "next/navigation"
import { useHotkeys } from "@/lib/hotkeys"
import { cycleStyle } from "@/lib/registry/styles"

/** ←/→ move between styles, C opens compare with this style on the left. */
export function StyleKeys({ slug }: { slug: string }) {
  const router = useRouter()
  useHotkeys({
    ArrowLeft: () => router.push(`/styles/${cycleStyle(slug, -1)}`),
    ArrowRight: () => router.push(`/styles/${cycleStyle(slug, 1)}`),
    c: () => router.push(`/compare?a=${slug}&b=${cycleStyle(slug, 1)}`),
  })
  return null
}

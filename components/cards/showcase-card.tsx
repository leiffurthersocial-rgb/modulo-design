import Link from "next/link"
import type { ShowcaseEntry } from "@/lib/registry/types"
import { getStyle } from "@/lib/registry/styles"

export function ShowcaseCard({ showcase, index }: { showcase: ShowcaseEntry; index: number }) {
  const [bg, ink, accent] = showcase.palette
  const style = getStyle(showcase.style)
  return (
    <Link href={`/showcases/${showcase.slug}`} className="m-card group block overflow-hidden">
      <div
        className="relative flex aspect-[16/10] flex-col justify-between border-b border-line p-5"
        style={{ background: bg, color: ink }}
        aria-hidden="true"
      >
        <span className="text-xs font-semibold tracking-[0.2em] uppercase opacity-70">
          {showcase.brand}
        </span>
        <span className="text-[clamp(1.5rem,3.2vw,2.5rem)] leading-none font-semibold tracking-tight">
          {showcase.name}
        </span>
        <span
          className="absolute top-5 right-5 size-10 rounded-full"
          style={{ background: accent }}
        />
      </div>
      <div className="flex items-start gap-3 p-4">
        <span className="m-meta pt-0.5">{String(index + 1).padStart(2, "0")}</span>
        <div className="min-w-0 flex-1">
          <h3 className="font-semibold tracking-tight">
            {showcase.brand} <span className="font-normal text-ink-3">— {showcase.name}</span>
          </h3>
          <p className="mt-1 line-clamp-2 text-sm text-ink-2">{showcase.description}</p>
          <p className="m-meta mt-3">
            {style?.name}
            {showcase.status === "planned" && " · In production"}
          </p>
        </div>
      </div>
    </Link>
  )
}

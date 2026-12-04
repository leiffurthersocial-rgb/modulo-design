import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { getShowcase, showcases } from "@/lib/registry/showcases"
import { getStyle } from "@/lib/registry/styles"
import { Icon } from "@/components/ui/icons"

export function generateStaticParams() {
  return showcases.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata(props: PageProps<"/showcases/[slug]">): Promise<Metadata> {
  const { slug } = await props.params
  const s = getShowcase(slug)
  return s ? { title: `${s.brand} — ${s.name}`, description: s.description } : {}
}

export default async function ShowcasePage(props: PageProps<"/showcases/[slug]">) {
  const { slug } = await props.params
  const showcase = getShowcase(slug)
  if (!showcase) notFound()
  const style = getStyle(showcase.style)
  const [bg, ink, accent] = showcase.palette

  return (
    <article className="m-container pt-8 md:pt-12">
      <nav aria-label="Breadcrumb" className="m-meta flex items-center gap-2">
        <Link href="/showcases" className="hover:text-ink">
          Showcases
        </Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{showcase.brand}</span>
      </nav>
      <div
        className="mt-6 flex min-h-[60vh] flex-col justify-between rounded-3xl p-8 md:p-14"
        style={{ background: bg, color: ink }}
      >
        <p className="text-sm font-semibold tracking-[0.2em] uppercase opacity-70">
          {showcase.brand}
        </p>
        <div>
          <h1 className="text-[clamp(2.5rem,7vw,6rem)] leading-[0.92] font-semibold tracking-tight">
            {showcase.name}
          </h1>
          <p className="mt-4 max-w-xl text-lg opacity-80">{showcase.description}</p>
        </div>
        <span className="size-14 rounded-full" style={{ background: accent }} aria-hidden="true" />
      </div>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <p className="text-ink-2">
          {showcase.status === "planned" ? "This showcase is in production." : null} Built for{" "}
          {style ? (
            <Link href={`/styles/${style.slug}`} className="text-ink underline underline-offset-4">
              {style.name}
            </Link>
          ) : (
            showcase.style
          )}
          .
        </p>
        <Link href="/showcases" className="m-btn">
          <Icon name="arrowLeft" size={16} /> All showcases
        </Link>
      </div>
    </article>
  )
}

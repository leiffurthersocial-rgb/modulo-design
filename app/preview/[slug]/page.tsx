import { Suspense } from "react"
import { notFound } from "next/navigation"
import { elements, getElement } from "@/lib/registry/elements"
import { ElementStage } from "@/components/preview/element-stage"

export function generateStaticParams() {
  return elements.map((e) => ({ slug: e.slug }))
}

export async function generateMetadata(props: PageProps<"/preview/[slug]">) {
  const { slug } = await props.params
  return { title: `Preview · ${getElement(slug)?.name ?? slug}` }
}

/** Iframe-isolated render of a single element: `/preview/<slug>?style=…&variant=…`. */
export default async function PreviewPage(props: PageProps<"/preview/[slug]">) {
  const { slug } = await props.params
  const el = getElement(slug)
  if (!el) notFound()
  return (
    <Suspense fallback={<div className="min-h-dvh" />}>
      <ElementStage slug={el.slug} variants={el.variants.map((v) => v.id)} />
    </Suspense>
  )
}

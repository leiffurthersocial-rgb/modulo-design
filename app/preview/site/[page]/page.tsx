import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { SITE_PAGES, isSitePage } from "@/lib/preview-protocol"
import { LumenHome } from "@/components/sample-site/home"
import { LumenProduct } from "@/components/sample-site/product"
import "@/components/sample-site/lumen.css"

export function generateStaticParams() {
  return SITE_PAGES.map((p) => ({ page: p.id }))
}

export async function generateMetadata(
  props: PageProps<"/preview/site/[page]">,
): Promise<Metadata> {
  const { page } = await props.params
  return { title: `Lumen — ${SITE_PAGES.find((p) => p.id === page)?.label ?? "Preview"}` }
}

/** The shared Lumen sample site, rendered in whatever style `?style=` names. */
export default async function SitePreviewPage(props: PageProps<"/preview/site/[page]">) {
  const { page } = await props.params
  if (!isSitePage(page)) notFound()
  return page === "home" ? <LumenHome /> : <LumenProduct />
}

import { styles } from "./registry/styles"
import { elements, categories, elementHref } from "./registry/elements"
import { showcases } from "./registry/showcases"
import { nav } from "./site"

export type SearchKind = "page" | "style" | "element" | "showcase" | "category" | "action"

export type SearchItem = {
  id: string
  kind: SearchKind
  title: string
  subtitle: string
  href: string
  keywords: string[]
}

/** Everything ⌘K can jump to, generated from the registries. */
export function buildSearchIndex(): SearchItem[] {
  const items: SearchItem[] = [
    {
      id: "page:home",
      kind: "page",
      title: "Home",
      subtitle: "Modulo Design",
      href: "/",
      keywords: [],
    },
    ...nav.map((n) => ({
      id: `page:${n.href}`,
      kind: "page" as const,
      title: n.label,
      subtitle: `${n.index} — Section`,
      href: n.href,
      keywords: [],
    })),
  ]
  for (const s of styles) {
    items.push({
      id: `style:${s.slug}`,
      kind: "style",
      title: s.name,
      subtitle: s.status === "ready" ? s.tagline : "In the studio — coming soon",
      href: `/styles/${s.slug}`,
      keywords: [...s.tags, s.era],
    })
  }
  for (const c of categories) {
    items.push({
      id: `category:${c.slug}`,
      kind: "category",
      title: c.name,
      subtitle: c.description,
      href: `/elements?category=${c.slug}`,
      keywords: [],
    })
  }
  for (const e of elements) {
    items.push({
      id: `element:${e.slug}`,
      kind: "element",
      title: e.name,
      subtitle: e.description,
      href: elementHref(e),
      keywords: [...e.tags, e.category],
    })
  }
  for (const s of showcases) {
    items.push({
      id: `showcase:${s.slug}`,
      kind: "showcase",
      title: `${s.brand} — ${s.name}`,
      subtitle: s.description,
      href: `/showcases/${s.slug}`,
      keywords: [...s.tags, s.style],
    })
  }
  return items
}

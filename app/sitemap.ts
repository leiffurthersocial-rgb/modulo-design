import type { MetadataRoute } from "next"
import { site } from "@/lib/site"
import { styles } from "@/lib/registry/styles"
import { elements, elementHref } from "@/lib/registry/elements"
import { showcases } from "@/lib/registry/showcases"

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (path: string) => `${site.url}${path}`
  return [
    { url: u("/"), changeFrequency: "weekly", priority: 1 },
    ...["/styles", "/showcases", "/elements", "/compare"].map((p) => ({
      url: u(p),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...styles.map((s) => ({
      url: u(`/styles/${s.slug}`),
      lastModified: s.added,
      priority: s.status === "ready" ? 0.7 : 0.3,
    })),
    ...elements.map((e) => ({ url: u(elementHref(e)), lastModified: e.added, priority: 0.6 })),
    ...showcases.map((s) => ({
      url: u(`/showcases/${s.slug}`),
      lastModified: s.added,
      priority: 0.5,
    })),
  ]
}

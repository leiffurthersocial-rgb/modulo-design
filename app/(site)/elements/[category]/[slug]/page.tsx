import type { Metadata } from "next"
import Link from "next/link"
import { Suspense } from "react"
import { notFound } from "next/navigation"
import {
  elements,
  getCategory,
  getElement,
  elementHtmlPath,
  elementSourcePath,
} from "@/lib/registry/elements"
import { highlightFile } from "@/lib/source"
import { ElementPreview, ElementPreviewFromUrl } from "@/components/element-ui/element-preview"
import { ElementCard } from "@/components/cards/element-card"
import { FavoriteButton } from "@/components/cards/favorite-button"
import { CodeBlock } from "@/components/ui/code-block"
import { Tabs } from "@/components/ui/tabs"

export function generateStaticParams() {
  return elements.map((e) => ({ category: e.category, slug: e.slug }))
}

export async function generateMetadata(
  props: PageProps<"/elements/[category]/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params
  const el = getElement(slug)
  if (!el) return {}
  return { title: el.name, description: el.description }
}

export default async function ElementPage(props: PageProps<"/elements/[category]/[slug]">) {
  const { category, slug } = await props.params
  const el = getElement(slug)
  if (!el || el.category !== category) notFound()
  const cat = getCategory(el.category)

  const react = await highlightFile(elementSourcePath(el))
  const html = el.html ? await highlightFile(elementHtmlPath(el)) : null
  const theme = await highlightFile("styles/tokens/tailwind-theme.css")
  const related = elements
    .filter((e) => e.category === el.category && e.slug !== el.slug)
    .slice(0, 3)

  const facts: [string, string][] = [
    ["Category", cat?.name ?? el.category],
    ["Variants", el.variants.map((v) => v.name).join(", ")],
    ["Styles", el.styles === "all" ? "All (token-driven)" : el.styles.join(", ")],
    ["Animated", el.animated ? "Yes — with reduced-motion fallback" : "No"],
    ["Touch", el.touch ? "Works with touch" : "Pointer only"],
    ["Complexity", ["", "Simple", "Moderate", "Advanced"][el.complexity]!],
  ]

  return (
    <article>
      <header className="m-container pt-8 md:pt-12">
        <nav aria-label="Breadcrumb" className="m-meta flex flex-wrap items-center gap-2">
          <Link href="/elements" className="hover:text-ink">
            Elements
          </Link>
          <span aria-hidden="true">/</span>
          <Link href={`/elements?category=${el.category}`} className="hover:text-ink">
            {cat?.name}
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{el.name}</span>
        </nav>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <h1 className="text-[clamp(2.25rem,5vw,4rem)] leading-[0.95] font-semibold tracking-[-0.04em]">
              {el.name}
            </h1>
            <p className="mt-4 text-lg text-pretty text-ink-2">{el.description}</p>
          </div>
          <FavoriteButton id={`element:${el.slug}`} label={el.name} />
        </div>
      </header>

      <section aria-label="Live preview" className="m-container mt-8">
        <Suspense
          fallback={
            <ElementPreview
              slug={el.slug}
              name={el.name}
              variants={el.variants}
              height={el.height + 120}
            />
          }
        >
          <ElementPreviewFromUrl
            slug={el.slug}
            name={el.name}
            variants={el.variants}
            height={el.height + 120}
            hotkeys
          />
        </Suspense>
        <p className="m-meta m-kbd-hint mt-3">
          ← → switch style · F fullscreen · the URL always reflects what you see
        </p>
      </section>

      <div className="m-container mt-12 grid gap-10 lg:grid-cols-12">
        <section aria-labelledby="code" className="min-w-0 lg:col-span-8">
          <h2 id="code" className="mb-4 text-2xl font-semibold tracking-tight">
            Code
          </h2>
          <Tabs
            label="Code format"
            tabs={[
              ...(react
                ? [
                    {
                      id: "react",
                      label: "React + Tailwind",
                      content: <CodeBlock source={react} />,
                    },
                  ]
                : []),
              ...(html
                ? [{ id: "html", label: "HTML / CSS", content: <CodeBlock source={html} /> }]
                : []),
              ...(theme
                ? [
                    {
                      id: "setup",
                      label: "Setup",
                      content: (
                        <div>
                          <p className="mb-3 text-sm text-ink-2">
                            Import this theme after{" "}
                            <code className="font-mono text-xs">
                              @import &quot;tailwindcss&quot;
                            </code>{" "}
                            and define the <code className="font-mono text-xs">--s-*</code>{" "}
                            variables (copy them from any{" "}
                            <Link href="/styles" className="underline underline-offset-2">
                              style page
                            </Link>
                            ). Every element then works unchanged.
                          </p>
                          <CodeBlock source={theme} />
                        </div>
                      ),
                    },
                  ]
                : []),
            ]}
          />
          <p className="mt-3 text-sm text-ink-3">
            This is the exact file that renders the preview above, read at build time. Colours,
            radii and motion come from Modulo style tokens (
            <code className="font-mono text-xs">--s-*</code>).
          </p>
        </section>
        <aside className="lg:col-span-4">
          <h2 className="m-meta">Details</h2>
          <dl className="mt-3 divide-y divide-line border-y border-line text-sm">
            {facts.map(([k, v]) => (
              <div key={k} className="grid grid-cols-3 gap-3 py-2.5">
                <dt className="text-ink-3">{k}</dt>
                <dd className="col-span-2">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 flex flex-wrap gap-1.5">
            {el.tags.map((t) => (
              <span
                key={t}
                className="rounded-full border border-line px-2 py-0.5 text-xs text-ink-3"
              >
                {t}
              </span>
            ))}
          </p>
        </aside>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related" className="m-container mt-20">
          <h2 id="related" className="mb-6 text-2xl font-semibold tracking-tight">
            More in {cat?.name}
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}>
                <ElementCard element={r} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  )
}

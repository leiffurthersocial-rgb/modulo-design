import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { getStyle, styles, cycleStyle, readyStyles } from "@/lib/registry/styles"
import { getStyleTokens, highlightFile } from "@/lib/source"
import { StyleMini } from "@/components/styles/style-mini"
import { TokenView } from "@/components/styles/token-view"
import { StyleKeys } from "@/components/styles/style-keys"
import { StyleCard, PlannedStyleCard } from "@/components/cards/style-card"
import { FavoriteButton } from "@/components/cards/favorite-button"
import { CodeBlock } from "@/components/ui/code-block"
import { Icon } from "@/components/ui/icons"

export function generateStaticParams() {
  return styles.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata(props: PageProps<"/styles/[slug]">): Promise<Metadata> {
  const { slug } = await props.params
  const style = getStyle(slug)
  if (!style) return {}
  return { title: style.name, description: `${style.tagline} ${style.description}` }
}

export default async function StylePage(props: PageProps<"/styles/[slug]">) {
  const { slug } = await props.params
  const style = getStyle(slug)
  if (!style) notFound()

  const ready = style.status === "ready"
  const tokens = ready ? await getStyleTokens(slug) : null
  const source = ready ? await highlightFile(`styles/tokens/${slug}.css`) : null
  const similar = style.similar.map(getStyle).filter((s) => s !== undefined)
  const prev = ready ? cycleStyle(slug, -1) : null
  const next = ready ? cycleStyle(slug, 1) : null

  return (
    <article>
      {ready && <StyleKeys slug={slug} />}
      <header className="m-container pt-8 md:pt-12">
        <nav aria-label="Breadcrumb" className="m-meta flex items-center gap-2">
          <Link href="/styles" className="hover:text-ink">
            Styles
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{style.name}</span>
        </nav>
        <div className="mt-6 grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="m-meta">{style.era}</p>
            <h1 className="mt-3 text-[clamp(2.5rem,6vw,5rem)] leading-[0.95] font-semibold tracking-[-0.04em] text-balance">
              {style.name}
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-pretty text-ink-2">{style.tagline}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2 md:col-span-4 md:justify-end">
            <FavoriteButton id={`style:${slug}`} label={style.name} />
            {ready && (
              <Link href={`/compare?a=${slug}&b=${next}`} className="m-btn">
                <Icon name="columns" size={16} /> Compare
                <kbd className="m-kbd m-kbd-hint">C</kbd>
              </Link>
            )}
          </div>
        </div>
      </header>

      <section aria-label="Live miniature" className="m-container mt-10">
        <div className="overflow-hidden rounded-2xl border border-line">
          <StyleMini slug={slug} className="aspect-[16/9] md:aspect-[21/9]" />
        </div>
        {ready && (
          <div className="mt-3 flex items-center justify-between">
            <Link
              href={`/styles/${prev}`}
              className="m-btn"
              aria-label={`Previous style: ${getStyle(prev)?.name}`}
            >
              <Icon name="arrowLeft" size={16} />{" "}
              <span className="hidden sm:inline">{getStyle(prev)?.name}</span>
            </Link>
            <span className="m-meta m-kbd-hint hidden md:inline">← → to switch styles</span>
            <Link
              href={`/styles/${next}`}
              className="m-btn"
              aria-label={`Next style: ${getStyle(next)?.name}`}
            >
              <span className="hidden sm:inline">{getStyle(next)?.name}</span>{" "}
              <Icon name="arrowRight" size={16} />
            </Link>
          </div>
        )}
        {!ready && (
          <p className="mt-4 rounded-xl border border-dashed border-line-2 p-4 text-sm text-ink-2">
            This style is <strong className="text-ink">in the studio</strong>. Its token set is
            being built; the preview above uses the default tokens.
          </p>
        )}
      </section>

      <div className="m-container mt-16 grid gap-12 lg:grid-cols-12">
        <section aria-labelledby="about" className="lg:col-span-7">
          <h2 id="about" className="m-meta">
            About
          </h2>
          <p className="mt-3 text-xl leading-relaxed text-pretty">{style.description}</p>
          {style.history.length > 0 && (
            <>
              <h3 className="m-meta mt-10">History & origin</h3>
              <div className="mt-3 space-y-4 text-ink-2">
                {style.history.map((p) => (
                  <p key={p.slice(0, 32)}>{p}</p>
                ))}
              </div>
            </>
          )}
        </section>
        <aside className="lg:col-span-5">
          <h2 className="m-meta">Key traits</h2>
          <ul className="mt-3 divide-y divide-line border-y border-line">
            {style.traits.map((t, i) => (
              <li key={t} className="flex gap-4 py-3">
                <span className="m-meta pt-0.5">{String(i + 1).padStart(2, "0")}</span>
                {t}
              </li>
            ))}
          </ul>
        </aside>
      </div>

      {(style.dos.length > 0 || style.donts.length > 0) && (
        <section
          aria-label="Do's and don'ts"
          className="m-container mt-16 grid gap-4 md:grid-cols-2"
        >
          <div className="rounded-2xl border border-line bg-panel p-6">
            <h2 className="font-semibold">Do</h2>
            <ul className="mt-3 space-y-2 text-ink-2">
              {style.dos.map((d) => (
                <li key={d} className="flex gap-3">
                  <Icon name="check" size={18} className="mt-0.5 shrink-0 text-ink" /> {d}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-line bg-panel p-6">
            <h2 className="font-semibold">Don’t</h2>
            <ul className="mt-3 space-y-2 text-ink-2">
              {style.donts.map((d) => (
                <li key={d} className="flex gap-3">
                  <Icon name="close" size={18} className="mt-0.5 shrink-0 text-accent" /> {d}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {tokens && (
        <section aria-labelledby="tokens" className="m-container mt-20">
          <div className="mb-6 flex items-end justify-between border-b border-line pb-4">
            <h2 id="tokens" className="text-2xl font-semibold tracking-tight">
              Design tokens
            </h2>
            <span className="m-meta">{tokens.parsed.tokens.length} tokens</span>
          </div>
          <TokenView slug={slug} tokens={tokens.parsed.tokens} contrast={tokens.contrast} />
          {source && (
            <div className="mt-10">
              <CodeBlock source={source} />
            </div>
          )}
        </section>
      )}

      {similar.length > 0 && (
        <section aria-labelledby="similar" className="m-container mt-20">
          <h2 id="similar" className="mb-6 text-2xl font-semibold tracking-tight">
            Similar styles
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {similar
              .filter((s) => s.status === "ready")
              .map((s) => (
                <li key={s.slug}>
                  <StyleCard style={s} index={readyStyles.indexOf(s)} />
                </li>
              ))}
          </ul>
          {similar.some((s) => s.status === "planned") && (
            <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {similar
                .filter((s) => s.status === "planned")
                .map((s) => (
                  <li key={s.slug}>
                    <PlannedStyleCard style={s} />
                  </li>
                ))}
            </ul>
          )}
        </section>
      )}
    </article>
  )
}

import Link from "next/link"
import { cacheLife } from "next/cache"
import { StyleMorph } from "@/components/styles/style-morph"
import { ElementPreview } from "@/components/element-ui/element-preview"
import { readyStyles, styles } from "@/lib/registry/styles"
import { elements, elementHref, elementOfTheDay, getCategory } from "@/lib/registry/elements"
import { showcases } from "@/lib/registry/showcases"
import { Icon } from "@/components/ui/icons"

export default function HomePage() {
  return (
    <>
      <section className="m-container grid items-center gap-10 pt-10 pb-16 md:pt-16 lg:grid-cols-12 lg:gap-12 lg:pt-20 lg:pb-24">
        <div className="lg:col-span-5">
          <p className="m-meta">
            {readyStyles.length} styles live · {styles.length} on the map · {elements.length}{" "}
            elements
          </p>
          <h1 className="mt-5 text-[clamp(3rem,7.5vw,6.5rem)] leading-[0.9] font-semibold tracking-[-0.05em] text-balance">
            One site.
            <br />
            <span className="text-ink-3">Every style.</span>
          </h1>
          <p className="mt-6 max-w-md text-lg text-pretty text-ink-2">
            Modulo is a live museum of web design. Re-skin a real site in any style, compare two
            side by side, explore original showcase sites and copy UI elements that actually work.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            <Link href="/styles" className="m-btn m-btn-primary">
              Explore styles <Icon name="arrowRight" size={16} />
            </Link>
            <Link href="/compare" className="m-btn">
              Compare two <Icon name="columns" size={16} />
            </Link>
          </div>
        </div>
        <div className="lg:col-span-7">
          <StyleMorph />
        </div>
      </section>

      <Pillars />
      <ElementOfTheDay />
      <RecentlyAdded />
    </>
  )
}

function Pillars() {
  const pillars = [
    {
      index: "01",
      href: "/styles",
      title: "Styles",
      body: "One sample site, many skins. Switch live, compare side by side, read the history and tokens.",
      count: `${readyStyles.length} live`,
    },
    {
      index: "02",
      href: "/showcases",
      title: "Showcases",
      body: "Original sites designed from scratch for a single style — each with its own fictional brand.",
      count: `${showcases.length} in the programme`,
    },
    {
      index: "03",
      href: "/elements",
      title: "Elements",
      body: "A searchable library of live UI pieces with variants and copyable React + Tailwind source.",
      count: `${elements.length} and growing`,
    },
  ]
  return (
    <section aria-labelledby="pillars" className="m-container">
      <h2 id="pillars" className="sr-only">
        Explore Modulo
      </h2>
      <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
        {pillars.map((p) => (
          <li key={p.href} className="bg-canvas">
            <Link
              href={p.href}
              className="group flex h-full flex-col p-6 transition-colors hover:bg-panel md:min-h-64 md:p-8"
            >
              <span className="m-meta">{p.index}</span>
              <span className="mt-10 flex items-center justify-between text-3xl font-semibold tracking-tight md:mt-auto">
                {p.title}
                <Icon
                  name="arrowRight"
                  className="text-ink-3 transition-transform duration-200 group-hover:translate-x-1"
                />
              </span>
              <span className="mt-3 text-sm text-ink-2">{p.body}</span>
              <span className="m-meta mt-4">{p.count}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

async function ElementOfTheDay() {
  "use cache"
  cacheLife("days")
  const el = elementOfTheDay(new Date())
  return (
    <section aria-labelledby="eotd" className="m-container mt-24 grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <p className="m-meta">Element of the day · {getCategory(el.category)?.name}</p>
        <h2 id="eotd" className="mt-3 text-4xl font-semibold tracking-tight">
          {el.name}
        </h2>
        <p className="mt-3 text-ink-2">{el.description}</p>
        <Link href={elementHref(el)} className="m-btn mt-6">
          View code &amp; variants <Icon name="arrowRight" size={16} />
        </Link>
      </div>
      <div className="lg:col-span-8">
        <ElementPreview
          slug={el.slug}
          name={el.name}
          variants={el.variants}
          height={el.height + 60}
        />
      </div>
    </section>
  )
}

function RecentlyAdded() {
  const items = [
    ...readyStyles.map((s) => ({
      kind: "Style",
      title: s.name,
      href: `/styles/${s.slug}`,
      added: s.added,
    })),
    ...elements.map((e) => ({
      kind: "Element",
      title: e.name,
      href: elementHref(e),
      added: e.added,
    })),
  ]
    .sort((a, b) => b.added.localeCompare(a.added))
    .slice(0, 8)

  return (
    <section aria-labelledby="recent" className="m-container mt-24">
      <div className="flex items-end justify-between border-b border-line pb-4">
        <h2 id="recent" className="text-2xl font-semibold tracking-tight">
          Recently added
        </h2>
        <span className="m-meta">Updated {items[0]?.added}</span>
      </div>
      <ol className="grid sm:grid-cols-2">
        {items.map((item, i) => (
          <li
            key={item.href}
            className="border-b border-line sm:odd:border-r sm:odd:pr-6 sm:even:pl-6"
          >
            <Link href={item.href} className="group flex min-h-14 items-center gap-4 py-3">
              <span className="m-meta w-6">{String(i + 1).padStart(2, "0")}</span>
              <span className="flex-1 font-medium">{item.title}</span>
              <span className="m-meta">{item.kind}</span>
              <Icon
                name="arrowRight"
                size={16}
                className="text-ink-3 transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          </li>
        ))}
      </ol>
    </section>
  )
}

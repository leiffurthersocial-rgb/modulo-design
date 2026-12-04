import { lumen } from "./content"
import { LIcon, ProductArt } from "./art"
import { LumenFooter, LumenNav } from "./nav"
import { LumenLink } from "./lumen-link"
import { ProductConfigurator } from "./product-configurator"

/** Lumen product detail page (Halo pendant). */
export function LumenProduct() {
  const h = lumen.halo
  return (
    <div className="l-page">
      <LumenNav onProduct />
      <main id="lumen-main">
        <section data-section="product" className="l-section !pt-8" aria-label="Halo">
          <div className="l-container">
            <nav aria-label="Breadcrumb" className="s-muted mb-8 flex gap-2 text-sm">
              <LumenLink page="home" className="hover:text-s-fg">
                Lumen
              </LumenLink>
              <span aria-hidden="true">/</span>
              <span>Pendants</span>
              <span aria-hidden="true">/</span>
              <span aria-current="page" className="text-s-fg">
                Halo
              </span>
            </nav>
            <ProductConfigurator />
          </div>
        </section>

        <section data-section="specs" className="l-section l-alt" aria-labelledby="l-specs">
          <div className="l-container grid gap-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <p className="l-eyebrow s-eyebrow">Specifications</p>
              <h2 id="l-specs" className="l-h2 s-display mt-3">
                Made to disappear into the room.
              </h2>
            </div>
            <dl className="grid gap-x-8 sm:grid-cols-2 md:col-span-8">
              {h.specs.map(([k, v]) => (
                <div
                  key={k}
                  className="flex justify-between gap-4 border-b border-s-border/60 py-4"
                >
                  <dt className="s-muted">{k}</dt>
                  <dd className="text-right font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="md:col-span-8 md:col-start-5">
              <p className="s-eyebrow">In the box</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {h.inBox.map((i) => (
                  <li key={i} className="s-surface !rounded-s-btn px-4 py-2 text-sm">
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section data-section="reviews" className="l-section" aria-labelledby="l-reviews">
          <div className="l-container grid gap-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <p className="l-eyebrow s-eyebrow">Reviews</p>
              <h2 id="l-reviews" className="s-display mt-3 text-6xl tabular-nums">
                {h.rating}
              </h2>
              <p className="s-muted mt-2">Based on {h.reviews} verified reviews</p>
            </div>
            <ul className="grid gap-[var(--l-gap)] md:col-span-8 md:grid-cols-2">
              {h.reviewList.map((r) => (
                <li key={r.name} className="l-card s-surface l-reveal">
                  <p className="flex text-s-accent" aria-label={`${r.stars} out of 5 stars`}>
                    {Array.from({ length: r.stars }, (_, i) => (
                      <LIcon key={i} name="star" className="size-4 fill-current" />
                    ))}
                  </p>
                  <h3 className="mt-3 font-semibold">{r.title}</h3>
                  <p className="s-muted mt-2 text-sm">{r.body}</p>
                  <p className="mt-4 text-sm font-semibold">{r.name}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section data-section="related" className="l-section l-alt" aria-labelledby="l-related">
          <div className="l-container">
            <h2 id="l-related" className="l-h2 s-display">
              Complete the room
            </h2>
            <ul className="mt-10 grid gap-[var(--l-gap)] sm:grid-cols-3">
              {lumen.products.map((p) => (
                <li key={p.id} className="l-card s-surface l-reveal">
                  <ProductArt kind={p.id} className="mx-auto aspect-square w-3/4" />
                  <div className="mt-4 flex items-baseline justify-between">
                    <h3 className="font-semibold">
                      {p.name} <span className="s-muted font-normal">· {p.kind}</span>
                    </h3>
                    <span className="tabular-nums">${p.price}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <LumenFooter />
    </div>
  )
}

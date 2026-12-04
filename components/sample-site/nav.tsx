import { lumen } from "./content"
import { LIcon, LumenLogo } from "./art"
import { LumenLink } from "./lumen-link"

export function LumenNav({ onProduct = false }: { onProduct?: boolean }) {
  const base = onProduct ? "/preview/site/home" : ""
  return (
    <header className="l-nav">
      <nav aria-label="Lumen" className="l-container flex h-16 items-center gap-6">
        <LumenLink
          page="home"
          className="flex min-h-11 items-center gap-2 font-s-display text-lg font-bold"
        >
          <LumenLogo className="size-6" />
          {lumen.brand}
        </LumenLink>
        <ul className="hidden items-center gap-6 text-sm md:flex">
          <li>
            <LumenLink page="product" className="s-muted hover:text-s-fg">
              Halo
            </LumenLink>
          </li>
          {lumen.nav.map((n) => (
            <li key={n.label}>
              <a href={`${base}${n.href}`} className="s-muted hover:text-s-fg">
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="ml-auto flex items-center gap-2">
          <LumenLink page="product" className="s-btn s-btn-primary hidden !min-h-10 sm:inline-flex">
            Buy Halo
          </LumenLink>
          <details className="l-nav-menu relative md:hidden">
            <summary
              className="grid size-11 cursor-pointer place-items-center rounded-s-btn"
              aria-label="Menu"
            >
              <LIcon name="menu" className="size-6" />
            </summary>
            <ul className="s-surface absolute top-12 right-0 w-56 p-2 text-sm">
              <li>
                <LumenLink page="product" className="block rounded-s-sm px-3 py-3">
                  Halo
                </LumenLink>
              </li>
              {lumen.nav.map((n) => (
                <li key={n.label}>
                  <a href={`${base}${n.href}`} className="block rounded-s-sm px-3 py-3">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </details>
        </div>
      </nav>
    </header>
  )
}

export function LumenFooter() {
  return (
    <footer data-section="footer" className="border-t border-s-border/60">
      <div className="l-container grid gap-10 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="flex items-center gap-2 font-s-display text-lg font-bold">
            <LumenLogo className="size-6" /> {lumen.brand}
          </p>
          <p className="s-muted mt-3 max-w-xs text-sm">
            Light that follows the sun. Designed for homes, not data centres.
          </p>
          <form className="mt-6 flex max-w-sm gap-2" action="#" aria-label="Newsletter">
            <label className="sr-only" htmlFor="l-email">
              Email
            </label>
            <input
              id="l-email"
              type="email"
              placeholder="you@example.com"
              className="min-h-11 min-w-0 flex-1 rounded-s-btn border-[length:max(1px,var(--s-border-width))] border-s-border bg-s-surface px-4 text-sm text-s-fg placeholder:text-s-muted focus-visible:outline-2 focus-visible:outline-s-ring"
            />
            <button type="submit" className="s-btn s-btn-primary">
              Subscribe
            </button>
          </form>
        </div>
        {lumen.footer.map((col) => (
          <div key={col.title} className="md:col-span-2">
            <p className="s-eyebrow">{col.title}</p>
            <ul className="mt-3 space-y-1 text-sm">
              {col.links.map((l) => (
                <li key={l}>
                  <a href="#" className="s-muted inline-flex min-h-9 items-center hover:text-s-fg">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="l-container s-muted flex flex-wrap justify-between gap-2 border-t border-s-border/40 py-6 text-xs">
        <p>© Lumen Lighting Co. — a fictional company for Modulo Design.</p>
        <p>Privacy · Terms · Accessibility</p>
      </div>
    </footer>
  )
}

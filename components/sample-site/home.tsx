import { lumen } from "./content"
import { LIcon, ProductArt } from "./art"
import { LumenFooter, LumenNav } from "./nav"
import { LumenLink } from "./lumen-link"
import { Pricing } from "./pricing"

/** The Lumen landing page — one structure, every style. */
export function LumenHome() {
  return (
    <div className="l-page">
      <LumenNav />
      <main id="lumen-main">
        <Hero />
        <Press />
        <Features />
        <Bento />
        <Testimonials />
        <section
          id="pricing"
          data-section="pricing"
          className="l-section l-alt"
          aria-labelledby="l-pricing"
        >
          <div className="l-container">
            <div className="mx-auto max-w-2xl text-center">
              <p className="l-eyebrow s-eyebrow">Pricing</p>
              <h2 id="l-pricing" className="l-h2 s-display mt-3">
                The lights are yours. The app is free.
              </h2>
              <p className="s-muted mt-4">Upgrade for follow-the-sun and more. Cancel any time.</p>
            </div>
            <Pricing />
          </div>
        </section>
        <Faq />
        <Cta />
      </main>
      <LumenFooter />
    </div>
  )
}

function Hero() {
  const h = lumen.hero
  return (
    <section data-section="hero" className="l-section l-hero-wrap" aria-labelledby="l-hero">
      <div className="l-hero-bg" />
      <div className="l-container">
        <div className="l-hero-meta s-muted mb-10 items-center justify-between border-b border-s-border pb-3 text-sm">
          <span>{h.issue}</span>
          <span className="hidden sm:inline">{h.byline}</span>
        </div>
        <div className="l-hero">
          <div className="l-hero-text">
            <span
              className="l-hero-index s-display mb-4 text-[clamp(4rem,10vw,8rem)] leading-none text-s-accent"
              aria-hidden="true"
            >
              02
            </span>
            <p className="s-eyebrow">{h.eyebrow}</p>
            <h1 id="l-hero" className="l-hero-title s-display mt-4">
              {h.title[0]} <em>{h.title[1]}</em>
            </h1>
            <p className="l-hero-body s-muted mt-6">{h.body}</p>
            <div className="l-hero-actions mt-8">
              <LumenLink page="product" className="s-btn s-btn-primary">
                {h.primary}
                <LIcon name="arrow" className="size-4" />
              </LumenLink>
              <a href="#features" className="s-btn s-btn-secondary">
                {h.secondary}
              </a>
            </div>
          </div>
          <div className="l-hero-visual">
            <div className="l-hero-art">
              <ProductArt
                kind="halo"
                className="aspect-square w-full"
                label="Lumen Halo pendant light"
              />
            </div>
            <p className="l-hero-caption s-muted mt-3 text-sm italic">{h.caption}</p>
            <div
              className="l-hero-terminal s-surface overflow-hidden font-s-mono text-[0.8125rem] leading-7"
              role="img"
              aria-label="Terminal showing Lumen commands"
            >
              <div className="flex items-center gap-1.5 border-b border-s-border px-4 py-3">
                <span className="size-2.5 rounded-full bg-s-fg/25" />
                <span className="size-2.5 rounded-full bg-s-fg/25" />
                <span className="size-2.5 rounded-full bg-s-fg/25" />
                <span className="s-muted ml-3 text-xs">~/home — lumen</span>
              </div>
              <div className="p-5">
                {h.terminal.map((line, i) => (
                  <p key={i} className={line.prompt ? "" : "text-s-accent-2"}>
                    {line.prompt && <span className="text-s-accent">$ </span>}
                    {line.text}
                  </p>
                ))}
                <p>
                  <span className="text-s-accent">$ </span>
                  <span className="inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-s-fg motion-reduce:animate-none" />
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Press() {
  return (
    <section data-section="press" className="l-band py-8" aria-label="As featured in">
      <div className="l-container flex flex-wrap items-center justify-center gap-x-10 gap-y-3">
        <span className="s-eyebrow">As featured in</span>
        {lumen.press.map((p) => (
          <span key={p} className="s-muted font-s-display text-lg opacity-80">
            {p}
          </span>
        ))}
      </div>
    </section>
  )
}

function Features() {
  return (
    <section
      id="features"
      data-section="features"
      className="l-section"
      aria-labelledby="l-features"
    >
      <div className="l-container">
        <div className="max-w-2xl">
          <p className="l-eyebrow s-eyebrow">Why Lumen</p>
          <h2 id="l-features" className="l-h2 s-display mt-3">
            Lighting that thinks about light, so you don’t have to.
          </h2>
        </div>
        <ul className="mt-12 grid gap-[var(--l-gap)] sm:grid-cols-2 lg:grid-cols-3">
          {lumen.features.map((f) => (
            <li key={f.title} className="l-card s-surface l-reveal">
              <span className="l-icon">
                <LIcon name={f.icon} className="size-5" />
              </span>
              <h3 className="mt-5 text-lg font-semibold">{f.title}</h3>
              <p className="s-muted mt-2 text-[0.9375rem]">{f.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Bento() {
  return (
    <section data-section="bento" className="l-section l-alt" aria-labelledby="l-bento">
      <div className="l-container">
        <p className="l-eyebrow s-eyebrow">A day with Lumen</p>
        <h2 id="l-bento" className="l-h2 s-display mt-3 max-w-2xl">
          From first light to lights out.
        </h2>
        <div className="l-bento mt-12">
          <article className="l-card s-surface l-reveal flex flex-col">
            <h3 className="text-xl font-semibold">Follows the sun</h3>
            <p className="s-muted mt-2 max-w-sm text-sm">
              Colour temperature through a typical day in Lisbon.
            </p>
            <svg
              viewBox="0 0 600 220"
              className="mt-auto w-full pt-6"
              role="img"
              aria-label="Chart: cool light at midday, warm light morning and evening"
            >
              <defs>
                <linearGradient id="l-day" x1="0" x2="1">
                  <stop offset="0%" style={{ stopColor: "var(--s-accent-2)" }} />
                  <stop offset="50%" style={{ stopColor: "var(--s-accent)" }} />
                  <stop offset="100%" style={{ stopColor: "var(--s-accent-2)" }} />
                </linearGradient>
              </defs>
              <path
                d="M0 200 C150 200 180 30 300 30 S450 200 600 200"
                fill="none"
                stroke="url(#l-day)"
                strokeWidth="6"
                strokeLinecap="round"
              />
              {["06:00", "12:00", "18:00", "23:00"].map((t, i) => (
                <text
                  key={t}
                  x={20 + i * 180}
                  y="216"
                  fontSize="13"
                  fill="currentColor"
                  opacity="0.6"
                >
                  {t}
                </text>
              ))}
              <circle cx="300" cy="30" r="10" style={{ fill: "var(--s-accent)" }} />
            </svg>
          </article>
          <article className="l-card s-surface l-reveal">
            <p className="s-display text-5xl tabular-nums">−38%</p>
            <p className="s-muted mt-2 text-sm">Average energy use vs. always-on LED lighting.</p>
          </article>
          <article className="l-card s-surface l-reveal">
            <h3 className="font-semibold">Silent</h3>
            <svg viewBox="0 0 200 40" className="mt-4 w-full text-s-accent" aria-hidden="true">
              <path d="M0 20 H200" stroke="currentColor" strokeWidth="2" />
            </svg>
            <p className="s-muted mt-3 text-sm">0% flicker at every level.</p>
          </article>
          <article className="l-card s-surface l-reveal">
            <h3 className="font-semibold">Scenes</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {["Morning", "Focus", "Dinner", "Wind down", "Away"].map((s, i) => (
                <li
                  key={s}
                  className={`rounded-s-btn border-[length:max(1px,var(--s-border-width))] border-s-border px-3 py-1.5 text-sm ${
                    i === 3 ? "bg-s-accent text-s-accent-fg" : ""
                  }`}
                >
                  {s}
                </li>
              ))}
            </ul>
          </article>
          <article className="l-card s-surface l-reveal flex items-center gap-5">
            <ProductArt kind="orb" className="size-24 shrink-0" />
            <div>
              <h3 className="font-semibold">Orb, Halo & Line</h3>
              <p className="s-muted mt-1 text-sm">Every fixture speaks to every other — no hub.</p>
              <LumenLink
                page="product"
                className="s-link mt-2 inline-flex min-h-11 items-center text-sm"
              >
                Explore Halo →
              </LumenLink>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  const [first, ...rest] = lumen.testimonials
  return (
    <section data-section="testimonials" className="l-section" aria-labelledby="l-love">
      <div className="l-container">
        <h2 id="l-love" className="sr-only">
          What people say
        </h2>
        <figure className="l-reveal mx-auto max-w-4xl text-center">
          <blockquote className="l-quote s-display text-[clamp(1.75rem,3.6vw,3rem)]">
            “{first!.quote}”
          </blockquote>
          <figcaption className="s-muted mt-6 text-sm">
            <span className="font-semibold text-s-fg">{first!.name}</span> · {first!.role}
          </figcaption>
        </figure>
        <ul className="mt-16 grid gap-[var(--l-gap)] md:grid-cols-2">
          {rest.map((t) => (
            <li key={t.name} className="l-card s-surface l-reveal">
              <figure>
                <blockquote className="text-lg">“{t.quote}”</blockquote>
                <figcaption className="mt-5 flex items-center gap-3 text-sm">
                  <span
                    className="grid size-10 place-items-center rounded-full bg-s-accent font-semibold text-s-accent-fg"
                    aria-hidden="true"
                  >
                    {t.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                  <span>
                    <span className="block font-semibold">{t.name}</span>
                    <span className="s-muted">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Faq() {
  return (
    <section id="faq" data-section="faq" className="l-section" aria-labelledby="l-faq">
      <div className="l-container grid gap-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="l-eyebrow s-eyebrow">FAQ</p>
          <h2 id="l-faq" className="l-h2 s-display mt-3">
            Questions, answered.
          </h2>
        </div>
        <div className="md:col-span-8">
          {lumen.faq.map((f, i) => (
            <details key={f.q} className="l-faq border-b border-s-border/70 py-2" open={i === 0}>
              <summary className="flex items-center justify-between gap-4 py-3 text-lg font-semibold">
                {f.q}
                <LIcon name="plus" className="l-faq-plus size-5 shrink-0 text-s-accent" />
              </summary>
              <p className="s-muted pb-4">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function Cta() {
  return (
    <section data-section="cta" className="l-section" aria-labelledby="l-cta">
      <div className="l-container">
        <div className="l-card s-surface l-reveal relative overflow-hidden !py-[clamp(3rem,8vw,6rem)] text-center">
          <div className="l-hero-bg" />
          <h2 id="l-cta" className="l-h2 s-display mx-auto max-w-3xl">
            Live with Lumen for 60 days.
          </h2>
          <p className="s-muted mx-auto mt-4 max-w-md">
            Free shipping, free returns, and a light that gets better every evening.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <LumenLink page="product" className="s-btn s-btn-primary">
              Shop Halo — from $249
            </LumenLink>
            <a href="#faq" className="s-btn s-btn-ghost">
              Read the FAQ
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

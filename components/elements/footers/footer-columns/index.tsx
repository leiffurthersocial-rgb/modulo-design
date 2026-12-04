"use client"

/**
 * Footer — link columns, a newsletter form with inline validation and a legal
 * row. Columns become native <details> accordions on narrow containers so the
 * footer stays short on phones while every link is still reachable.
 */
import { useState, type FormEvent } from "react"

const columns = [
  { title: "Product", links: ["Features", "Pricing", "Changelog", "Roadmap"] },
  { title: "Company", links: ["About", "Careers", "Press", "Contact"] },
  { title: "Resources", links: ["Docs", "Guides", "Community", "Status"] },
]

export function FooterColumns({ newsletter = true }: { newsletter?: boolean }) {
  const [state, setState] = useState<"idle" | "error" | "done">("idle")

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const email = new FormData(e.currentTarget).get("email")?.toString() ?? ""
    setState(/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) ? "done" : "error")
  }

  return (
    <footer className="@container w-full border-t-[length:max(1px,var(--s-border-width))] border-s-border bg-s-bg-alt">
      <div className="mx-auto grid max-w-5xl gap-10 px-[clamp(1.25rem,4cqw,2.5rem)] py-12 @3xl:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <a
            href="#"
            className="inline-flex min-h-11 items-center gap-2 rounded-s-sm font-s-display text-lg font-bold s-focus"
          >
            <span aria-hidden="true" className="size-6 rounded-s-sm bg-s-accent" />
            Northwind
          </a>
          {newsletter ? (
            <form onSubmit={submit} noValidate className="mt-4 max-w-sm">
              <label htmlFor="footer-email" className="text-sm font-semibold">
                A short letter, once a month
              </label>
              <div className="mt-2 flex flex-wrap gap-2">
                <input
                  id="footer-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  aria-invalid={state === "error" || undefined}
                  aria-describedby="footer-email-msg"
                  className="min-h-11 min-w-48 flex-1 rounded-s-btn bg-s-surface px-3 text-base s-focus s-line placeholder:text-s-muted/70 aria-[invalid]:border-s-accent"
                />
                <button type="submit" className="s-btn s-btn-primary shrink-0">
                  Subscribe
                </button>
              </div>
              <p
                id="footer-email-msg"
                aria-live="polite"
                className={`mt-2 min-h-5 text-sm ${state === "error" ? "font-medium text-s-fg" : "text-s-muted"}`}
              >
                {state === "error"
                  ? "That email doesn’t look right."
                  : state === "done"
                    ? "Thanks — check your inbox."
                    : ""}
              </p>
            </form>
          ) : (
            <p className="mt-3 max-w-xs text-sm text-s-muted">
              Calm software for teams who would rather be outside.
            </p>
          )}
        </div>
        {columns.map((c) => (
          <div key={c.title}>
            <details open className="group @3xl:hidden">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-s-sm font-semibold s-focus [&::-webkit-details-marker]:hidden">
                {c.title}
                <span
                  aria-hidden="true"
                  className="transition-transform duration-s group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <List links={c.links} />
            </details>
            <div className="hidden @3xl:block">
              <h3 className="flex min-h-11 items-center font-semibold">{c.title}</h3>
              <List links={c.links} />
            </div>
          </div>
        ))}
      </div>
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 border-t border-s-border/60 px-[clamp(1.25rem,4cqw,2.5rem)] py-5 text-sm text-s-muted">
        <p>© 2026 Northwind Labs</p>
        <ul className="flex gap-4">
          {["Privacy", "Terms", "Cookies"].map((l) => (
            <li key={l}>
              <a
                href="#"
                className="inline-flex min-h-11 items-center rounded-s-sm s-focus hover:text-s-fg"
              >
                {l}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}

function List({ links }: { links: string[] }) {
  return (
    <ul className="grid">
      {links.map((l) => (
        <li key={l}>
          <a
            href="#"
            className="inline-flex min-h-11 items-center rounded-s-sm text-sm text-s-muted s-focus hover:text-s-fg"
          >
            {l}
          </a>
        </li>
      ))}
    </ul>
  )
}

export default function Demo({ variant = "newsletter" }: { variant?: string }) {
  return (
    <div className="flex min-h-full flex-col justify-end font-s-body text-s-fg">
      <FooterColumns newsletter={variant === "newsletter"} />
    </div>
  )
}

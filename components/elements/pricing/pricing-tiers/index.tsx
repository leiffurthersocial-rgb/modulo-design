"use client"

/**
 * Pricing tiers — three plans with a monthly/yearly switch (a radio group, so
 * arrow keys work), animated price digits, and a highlighted recommended plan.
 * Cards scroll-snap horizontally on narrow screens.
 */
import { useState } from "react"

const plans = [
  {
    name: "Starter",
    monthly: 0,
    blurb: "For trying things out.",
    features: ["1 project", "Community support", "Basic analytics"],
  },
  {
    name: "Studio",
    monthly: 24,
    blurb: "For small teams shipping weekly.",
    features: ["Unlimited projects", "Priority support", "Advanced analytics", "Custom domains"],
    featured: true,
  },
  {
    name: "Company",
    monthly: 89,
    blurb: "For organisations with rules.",
    features: ["Everything in Studio", "SSO & audit log", "99.99% SLA", "Dedicated manager"],
  },
]

export function PricingTiers({ layout = "cards" }: { layout?: "cards" | "compact" }) {
  const [yearly, setYearly] = useState(true)
  const price = (m: number) => (yearly ? Math.round(m * 0.8) : m)

  return (
    <div className="@container w-full">
      <fieldset className="mx-auto flex w-fit rounded-full bg-s-surface-2 p-1 s-line">
        <legend className="sr-only">Billing period</legend>
        {[
          { v: false, label: "Monthly" },
          { v: true, label: "Yearly · save 20%" },
        ].map((o) => (
          <label
            key={o.label}
            className={`relative flex min-h-11 cursor-pointer items-center rounded-full px-4 text-sm font-medium transition-colors duration-s has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-s-ring ${
              yearly === o.v ? "bg-s-accent text-s-accent-fg" : "text-s-muted"
            }`}
          >
            <input
              type="radio"
              name="billing"
              className="sr-only"
              checked={yearly === o.v}
              onChange={() => setYearly(o.v)}
            />
            {o.label}
          </label>
        ))}
      </fieldset>

      <ul
        data-swipe-ignore
        className={`mt-8 flex snap-x snap-mandatory [scrollbar-width:none] gap-4 overflow-x-auto px-1 pb-4 @2xl:grid @2xl:grid-cols-3 @2xl:overflow-visible ${layout === "compact" ? "@2xl:gap-0" : ""}`}
      >
        {plans.map((p) => (
          <li
            key={p.name}
            className={`flex w-[78%] shrink-0 snap-center flex-col p-6 @md:w-[60%] @2xl:w-auto ${
              layout === "compact"
                ? `border-[length:max(1px,var(--s-border-width))] border-s-border bg-s-surface first:rounded-l-s-lg last:rounded-r-s-lg @max-2xl:rounded-s-lg ${p.featured ? "relative z-10 @2xl:-my-3 @2xl:rounded-s-lg @2xl:shadow-s-lg" : ""}`
                : `rounded-s-lg s-line ${p.featured ? "bg-s-fg text-s-bg shadow-s-lg" : "bg-s-surface shadow-s-sm"}`
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-s-display text-lg font-semibold">{p.name}</h3>
              {p.featured && (
                <span className="rounded-full bg-s-accent px-2.5 py-0.5 text-xs font-semibold text-s-accent-fg">
                  Popular
                </span>
              )}
            </div>
            <p
              className={`mt-1 text-sm ${p.featured && layout === "cards" ? "opacity-75" : "text-s-muted"}`}
            >
              {p.blurb}
            </p>
            <p className="mt-6 flex items-baseline gap-1">
              <span className="font-s-display text-5xl font-bold tabular-nums">
                <span
                  key={`${p.name}-${yearly}`}
                  className="inline-block animate-[price-in_400ms_var(--s-ease)] motion-reduce:animate-none"
                >
                  ${price(p.monthly)}
                </span>
              </span>
              <span
                className={`text-sm ${p.featured && layout === "cards" ? "opacity-75" : "text-s-muted"}`}
              >
                / month
              </span>
            </p>
            <p
              className={`text-xs ${p.featured && layout === "cards" ? "opacity-75" : "text-s-muted"}`}
            >
              {p.monthly === 0
                ? "Free forever"
                : yearly
                  ? `Billed $${price(p.monthly) * 12} yearly`
                  : "Billed monthly"}
            </p>
            <ul className="mt-6 grid gap-2 text-sm">
              {p.features.map((f) => (
                <li key={f} className="flex gap-2">
                  <svg
                    viewBox="0 0 20 20"
                    className="mt-0.5 size-4 shrink-0 text-s-accent"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    aria-hidden="true"
                  >
                    <path d="M4 10l4 4 8-8" />
                  </svg>
                  {f}
                </li>
              ))}
            </ul>
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className={`s-btn mt-8 w-full ${p.featured ? "s-btn-primary" : "s-btn-secondary"}`}
            >
              {p.monthly === 0 ? "Start free" : `Choose ${p.name}`}
            </a>
          </li>
        ))}
      </ul>
      <style>{`@keyframes price-in { from { opacity: 0; transform: translateY(0.3em) } }`}</style>
    </div>
  )
}

export default function Demo({ variant = "cards" }: { variant?: string }) {
  return (
    <div className="grid min-h-full grid-cols-[minmax(0,1fr)] place-items-center p-6 font-s-body text-s-fg sm:p-10">
      <div className="w-full max-w-5xl">
        <PricingTiers layout={variant as "cards" | "compact"} />
      </div>
    </div>
  )
}

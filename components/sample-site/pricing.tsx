"use client"

import { useState } from "react"
import { lumen } from "./content"
import { LIcon } from "./art"

export function Pricing() {
  const [yearly, setYearly] = useState(true)
  return (
    <>
      <div className="mt-8 flex justify-center">
        <div
          role="radiogroup"
          aria-label="Billing period"
          className="s-surface inline-flex gap-1 !rounded-s-btn p-1"
        >
          {[
            { v: false, label: "Monthly" },
            { v: true, label: "Yearly · 2 months free" },
          ].map((o) => (
            <button
              key={o.label}
              type="button"
              role="radio"
              aria-checked={yearly === o.v}
              onClick={() => setYearly(o.v)}
              className={`min-h-11 rounded-s-btn px-4 text-sm font-semibold transition-colors duration-[var(--s-duration)] focus-visible:outline-2 focus-visible:outline-s-ring ${
                yearly === o.v ? "bg-s-accent text-s-accent-fg" : "text-s-muted"
              }`}
            >
              {o.label}
            </button>
          ))}
        </div>
      </div>
      <ul className="mt-10 grid gap-[var(--l-gap)] md:grid-cols-3">
        {lumen.plans.map((p) => {
          const price = yearly ? p.yearly : p.monthly
          return (
            <li
              key={p.name}
              className={`l-card s-surface l-reveal flex flex-col ${p.featured ? "ring-2 ring-s-accent md:-my-3 md:py-10" : ""}`}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="s-display text-2xl">{p.name}</h3>
                {p.featured && <span className="s-eyebrow">Most popular</span>}
              </div>
              <p className="s-muted mt-2 text-sm">{p.blurb}</p>
              <p className="mt-6 flex items-baseline gap-1">
                <span className="s-display text-5xl tabular-nums">${price}</span>
                <span className="s-muted text-sm">
                  {price === 0 ? "forever" : yearly ? "/ year" : "/ month"}
                </span>
              </p>
              <ul className="mt-6 flex-1 space-y-2.5 text-sm">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2.5">
                    <LIcon name="check" className="mt-0.5 size-4 shrink-0 text-s-accent" />
                    {f}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className={`s-btn mt-8 w-full ${p.featured ? "s-btn-primary" : "s-btn-secondary"}`}
              >
                {p.monthly === 0 ? "Get started" : `Choose ${p.name}`}
              </button>
            </li>
          )
        })}
      </ul>
    </>
  )
}

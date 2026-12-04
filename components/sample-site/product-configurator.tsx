"use client"

import { useState } from "react"
import { lumen } from "./content"
import { LIcon, ProductArt } from "./art"

const views = ["halo", "orb", "line"] as const

/** Gallery + finish/size options + add to bag. All state is local. */
export function ProductConfigurator() {
  const h = lumen.halo
  const [finish, setFinish] = useState<string>(h.finishes[2].id)
  const [size, setSize] = useState<string>(h.sizes[0].id)
  const [added, setAdded] = useState(false)
  const [view, setView] = useState(0)
  const color = h.finishes.find((f) => f.id === finish)!.color
  const extra = h.sizes.find((s) => s.id === size)!.extra
  const price = lumen.products[0].price + extra

  return (
    <div className="grid gap-[calc(var(--l-gap)*1.5)] lg:grid-cols-12">
      <div className="lg:col-span-7">
        <div
          className="l-gallery s-surface flex snap-x overflow-x-auto !p-0"
          data-swipe-ignore
          aria-label="Product images"
          tabIndex={0}
          onScroll={(e) => {
            const el = e.currentTarget
            setView(Math.round(el.scrollLeft / el.clientWidth))
          }}
        >
          {views.map((v) => (
            <div key={v} className="w-full shrink-0">
              <ProductArt
                kind={v === "halo" ? "halo" : v}
                finish={color}
                className="aspect-square w-full"
                label={`Halo, ${finish} finish — view ${v}`}
              />
            </div>
          ))}
        </div>
        <div className="mt-3 flex justify-center gap-2" aria-hidden="true">
          {views.map((v, i) => (
            <span
              key={v}
              className={`h-1.5 rounded-full bg-s-fg transition-all ${i === view ? "w-6 opacity-80" : "w-1.5 opacity-25"}`}
            />
          ))}
        </div>
      </div>

      <div className="lg:col-span-5">
        <p className="l-eyebrow s-eyebrow">Pendant · {h.reviews} reviews</p>
        <h1 className="s-display mt-3 text-[clamp(2.5rem,5vw,4rem)]">Halo</h1>
        <p className="mt-2 flex items-center gap-2 text-sm">
          <span className="flex text-s-accent" aria-hidden="true">
            {Array.from({ length: 5 }, (_, i) => (
              <LIcon key={i} name="star" className="size-4 fill-current" />
            ))}
          </span>
          <span className="s-muted">
            {h.rating} out of 5 · {h.reviews} reviews
          </span>
        </p>
        <p className="s-muted mt-5">
          A ring of light that follows the sun. Wide, glare-free diffusion for dining tables and
          kitchen islands.
        </p>
        <p className="s-display mt-6 text-4xl tabular-nums" aria-live="polite">
          ${price}
        </p>

        <fieldset className="mt-8">
          <legend className="text-sm font-semibold">
            Finish —{" "}
            <span className="s-muted font-normal">
              {h.finishes.find((f) => f.id === finish)!.name}
            </span>
          </legend>
          <div className="mt-3 flex gap-3">
            {h.finishes.map((f) => (
              <label key={f.id} className="relative grid size-12 cursor-pointer place-items-center">
                <input
                  type="radio"
                  name="finish"
                  value={f.id}
                  checked={finish === f.id}
                  onChange={() => setFinish(f.id)}
                  className="peer sr-only"
                />
                <span
                  className="size-10 rounded-full ring-1 ring-s-border ring-offset-2 ring-offset-s-bg peer-checked:ring-2 peer-checked:ring-s-accent peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-s-ring"
                  style={{ background: f.color }}
                />
                <span className="sr-only">{f.name}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-6">
          <legend className="text-sm font-semibold">Size</legend>
          <div className="mt-3 grid grid-cols-2 gap-3">
            {h.sizes.map((s) => (
              <label key={s.id} className="cursor-pointer">
                <input
                  type="radio"
                  name="size"
                  value={s.id}
                  checked={size === s.id}
                  onChange={() => setSize(s.id)}
                  className="peer sr-only"
                />
                <span className="s-surface flex min-h-14 items-center justify-between !rounded-s px-4 text-sm peer-checked:ring-2 peer-checked:ring-s-accent peer-focus-visible:outline-2 peer-focus-visible:outline-s-ring">
                  <span className="font-semibold">{s.name}</span>
                  <span className="s-muted">{s.extra ? `+$${s.extra}` : "Included"}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <button
          type="button"
          className="s-btn s-btn-primary mt-8 !min-h-14 w-full text-base"
          onClick={() => setAdded(true)}
          aria-live="polite"
        >
          {added ? (
            <>
              <LIcon name="check" className="size-5" /> Added to bag
            </>
          ) : (
            `Add to bag — $${price}`
          )}
        </button>
        <p className="s-muted mt-3 text-center text-sm">
          Free shipping · 60-day returns · 5-year warranty
        </p>
      </div>
    </div>
  )
}

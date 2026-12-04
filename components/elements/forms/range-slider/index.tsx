"use client"

/**
 * Range slider — a native <input type="range"> (so keyboard, screen readers and
 * touch all work for free) styled with tokens, with a filled track and a value
 * bubble. The thumb has a 44px hit area.
 */
import { useId, useState } from "react"

export function RangeSlider({
  label,
  min = 0,
  max = 100,
  step = 1,
  defaultValue = 40,
  format = (v: number) => String(v),
  showBubble = true,
  ticks,
}: {
  label: string
  min?: number
  max?: number
  step?: number
  defaultValue?: number
  format?: (v: number) => string
  showBubble?: boolean
  ticks?: number[]
}) {
  const id = useId()
  const [value, setValue] = useState(defaultValue)
  const pct = ((value - min) / (max - min)) * 100

  return (
    <div className="w-full">
      <div className="flex items-baseline justify-between">
        <label htmlFor={id} className="text-sm font-semibold">
          {label}
        </label>
        {!showBubble && (
          <output htmlFor={id} className="font-s-mono text-sm tabular-nums">
            {format(value)}
          </output>
        )}
      </div>
      <div className="relative mt-2" style={{ ["--pct" as string]: `${pct}%` }}>
        {showBubble && (
          <output
            htmlFor={id}
            aria-hidden="true"
            className="pointer-events-none absolute -top-9 left-[var(--pct)] -translate-x-1/2 rounded-s-sm bg-s-fg px-2 py-0.5 font-s-mono text-xs text-s-bg tabular-nums"
          >
            {format(value)}
          </output>
        )}
        <input
          id={id}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          aria-valuetext={format(value)}
          onChange={(e) => setValue(Number(e.target.value))}
          data-swipe-ignore
          className="range h-11 w-full cursor-pointer [touch-action:pan-y] appearance-none bg-transparent"
        />
        {ticks && (
          <div className="flex justify-between px-1 text-xs text-s-muted" aria-hidden="true">
            {ticks.map((t) => (
              <span key={t}>{format(t)}</span>
            ))}
          </div>
        )}
      </div>
      <style>{`
        .range::-webkit-slider-runnable-track { height: 6px; border-radius: 999px; background: linear-gradient(to right, var(--s-accent) var(--pct), var(--s-surface-2) var(--pct)); box-shadow: inset 0 0 0 1px var(--s-border); }
        .range::-moz-range-track { height: 6px; border-radius: 999px; background: var(--s-surface-2); box-shadow: inset 0 0 0 1px var(--s-border); }
        .range::-moz-range-progress { height: 6px; border-radius: 999px; background: var(--s-accent); }
        .range::-webkit-slider-thumb { appearance: none; width: 24px; height: 24px; margin-top: -9px; border-radius: 999px; background: var(--s-surface); border: 2px solid var(--s-accent); box-shadow: var(--s-shadow-sm); transition: transform var(--s-duration) var(--s-ease); }
        .range::-moz-range-thumb { width: 22px; height: 22px; border-radius: 999px; background: var(--s-surface); border: 2px solid var(--s-accent); box-shadow: var(--s-shadow-sm); }
        .range:active::-webkit-slider-thumb { transform: scale(1.15); }
        .range:focus-visible { outline: none; }
        .range:focus-visible::-webkit-slider-thumb { outline: 2px solid var(--s-ring); outline-offset: 3px; }
        .range:focus-visible::-moz-range-thumb { outline: 2px solid var(--s-ring); outline-offset: 3px; }
      `}</style>
    </div>
  )
}

export default function Demo({ variant = "bubble" }: { variant?: string }) {
  return (
    <div className="grid min-h-full grid-cols-[minmax(0,1fr)] place-items-center p-10 font-s-body text-s-fg">
      <div className="grid w-full max-w-sm gap-10 pt-6">
        {variant === "bubble" && (
          <RangeSlider label="Brightness" defaultValue={64} format={(v) => `${v}%`} />
        )}
        {variant === "inline" && (
          <>
            <RangeSlider
              label="Budget"
              min={0}
              max={5000}
              step={250}
              defaultValue={1500}
              format={(v) => `$${v.toLocaleString("en-US")}`}
              showBubble={false}
            />
            <RangeSlider label="Team size" min={1} max={50} defaultValue={8} showBubble={false} />
          </>
        )}
        {variant === "ticks" && (
          <RangeSlider
            label="Colour temperature"
            min={2200}
            max={6500}
            step={100}
            defaultValue={3000}
            format={(v) => `${v}K`}
            ticks={[2200, 3600, 5000, 6500]}
          />
        )}
      </div>
    </div>
  )
}

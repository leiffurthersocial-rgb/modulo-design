"use client"

/**
 * Segmented control — a radio group in disguise: arrow keys move the
 * selection, the thumb slides with a CSS transition (transform only), and it
 * is fully usable with touch and screen readers.
 */
import { useId, useState } from "react"

export function SegmentedControl({
  options,
  label,
  defaultValue,
  size = "md",
}: {
  options: string[]
  label: string
  defaultValue?: string
  size?: "md" | "lg"
}) {
  const name = useId()
  const [value, setValue] = useState(defaultValue ?? options[0]!)
  const index = options.indexOf(value)

  return (
    <fieldset className="w-full max-w-md">
      <legend className="mb-2 text-sm font-semibold">{label}</legend>
      <div
        className="relative grid rounded-s-btn bg-s-surface-2 p-1 s-line"
        style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}
      >
        <span
          aria-hidden="true"
          className="absolute inset-y-1 left-1 rounded-[calc(var(--s-radius-btn)-3px)] bg-s-surface shadow-s-sm transition-transform duration-s ease-s"
          style={{
            width: `calc((100% - 0.5rem) / ${options.length})`,
            transform: `translateX(${index * 100}%)`,
          }}
        />
        {options.map((o) => (
          <label
            key={o}
            className={`relative z-10 flex cursor-pointer items-center justify-center rounded-[calc(var(--s-radius-btn)-3px)] px-3 text-center font-medium transition-colors duration-s select-none has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-1 has-[:focus-visible]:outline-s-ring ${
              size === "lg" ? "min-h-12 text-base" : "min-h-11 text-sm"
            } ${o === value ? "text-s-fg" : "text-s-muted hover:text-s-fg"}`}
          >
            <input
              type="radio"
              name={name}
              value={o}
              checked={o === value}
              onChange={() => setValue(o)}
              className="sr-only"
            />
            {o}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export default function Demo({ variant = "two" }: { variant?: string }) {
  return (
    <div className="grid min-h-full grid-cols-[minmax(0,1fr)] place-items-center p-10 font-s-body text-s-fg">
      {variant === "two" && <SegmentedControl label="View" options={["List", "Board"]} />}
      {variant === "four" && (
        <SegmentedControl
          label="Range"
          options={["Day", "Week", "Month", "Year"]}
          defaultValue="Week"
        />
      )}
      {variant === "large" && (
        <SegmentedControl label="Size" options={["S", "M", "L"]} defaultValue="M" size="lg" />
      )}
    </div>
  )
}

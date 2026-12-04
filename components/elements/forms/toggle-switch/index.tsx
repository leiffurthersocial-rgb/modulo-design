"use client"

/**
 * Toggle switch — a real `role="switch"` button with a 44px hit area, a springy
 * thumb (transform-only) and keyboard support for free (Space/Enter).
 */
import { useId, useState } from "react"

export function ToggleSwitch({
  checked,
  onChange,
  label,
  showIcons = false,
  labelHidden = false,
}: {
  checked: boolean
  onChange: (next: boolean) => void
  label: string
  showIcons?: boolean
  labelHidden?: boolean
}) {
  const id = useId()
  return (
    <div className="flex items-center gap-3">
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={labelHidden ? label : undefined}
        onClick={() => onChange(!checked)}
        className="group relative inline-flex h-11 w-[4.25rem] shrink-0 touch-manipulation items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-s-ring"
      >
        {/* Track */}
        <span
          aria-hidden="true"
          className={`absolute inset-x-0 inset-y-1.5 rounded-full border-[length:max(1px,var(--s-border-width))] border-s-border transition-colors duration-[var(--s-duration)] ease-s ${
            checked ? "bg-s-accent" : "bg-s-surface-2"
          }`}
        />
        {/* Thumb */}
        <span
          aria-hidden="true"
          className={`relative ml-2 grid size-6 place-items-center rounded-full bg-s-surface text-[11px] shadow-s-sm transition-transform duration-[var(--s-duration)] ease-[cubic-bezier(0.34,1.56,0.64,1)] group-active:scale-90 ${
            checked ? "translate-x-[1.75rem] text-s-accent" : "translate-x-0 text-s-muted"
          }`}
        >
          {showIcons && (checked ? "✓" : "–")}
        </span>
      </button>
      {!labelHidden && (
        <label htmlFor={id} className="cursor-pointer text-s-fg select-none">
          {label}
        </label>
      )}
    </div>
  )
}

export default function Demo({ variant = "default" }: { variant?: string }) {
  const [a, setA] = useState(true)
  const [b, setB] = useState(false)
  return (
    <div className="grid min-h-full grid-cols-[minmax(0,1fr)] place-items-center p-10 font-s-body">
      <div className="flex flex-col gap-4">
        {variant === "default" && (
          <>
            <ToggleSwitch checked={a} onChange={setA} label="Notifications" labelHidden />
            <ToggleSwitch checked={b} onChange={setB} label="Sync" labelHidden />
          </>
        )}
        {variant === "labelled" && (
          <>
            <ToggleSwitch checked={a} onChange={setA} label="Email notifications" />
            <ToggleSwitch checked={b} onChange={setB} label="Weekly digest" />
          </>
        )}
        {variant === "icons" && (
          <>
            <ToggleSwitch checked={a} onChange={setA} label="Auto-update" showIcons />
            <ToggleSwitch checked={b} onChange={setB} label="Beta features" showIcons />
          </>
        )}
      </div>
    </div>
  )
}

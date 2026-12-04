"use client"

import { Icon } from "@/components/ui/icons"
import { readyStyles } from "@/lib/registry/styles"

export function StyleSelect({
  value,
  onChange,
  label,
  disabled,
}: {
  value: string
  onChange: (slug: string) => void
  label: string
  disabled?: string | null
}) {
  return (
    <label className="relative min-w-0">
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="m-target h-9 w-full max-w-[12rem] min-w-0 appearance-none truncate rounded-full bg-transparent pr-7 pl-3 text-sm font-medium hover:bg-panel-2 lg:max-w-none"
      >
        {readyStyles.map((s) => (
          <option key={s.slug} value={s.slug} disabled={s.slug === disabled}>
            {s.name}
          </option>
        ))}
      </select>
      <Icon
        name="chevronDown"
        size={14}
        className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 text-ink-3"
      />
    </label>
  )
}

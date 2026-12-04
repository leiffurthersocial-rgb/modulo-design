"use client"

import { Icon } from "@/components/ui/icons"
import { cycleTheme, useThemePref } from "@/lib/theme"

const labels = { system: "System theme", light: "Light theme", dark: "Dark theme" } as const
const icons = { system: "monitor", light: "sun", dark: "moon" } as const

export function ThemeToggle() {
  const pref = useThemePref()
  return (
    <button
      type="button"
      className="m-icon-btn"
      onClick={cycleTheme}
      aria-label={`${labels[pref]} — switch theme`}
      title={labels[pref]}
    >
      <Icon name={icons[pref]} />
    </button>
  )
}

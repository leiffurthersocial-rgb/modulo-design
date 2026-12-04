"use client"

import { Icon } from "@/components/ui/icons"
import { toggleGrid, useGridOn } from "@/lib/theme"

/** The visible modular grid — toggled with G or the header button. */
export function GridOverlay() {
  return (
    <div className="m-grid-overlay" aria-hidden="true">
      <div className="m-container">
        {Array.from({ length: 12 }, (_, i) => (
          <span key={i} />
        ))}
      </div>
    </div>
  )
}

export function GridToggle() {
  const on = useGridOn()
  return (
    <button
      type="button"
      className="m-icon-btn"
      onClick={toggleGrid}
      aria-pressed={on}
      aria-label="Show layout grid"
      title="Layout grid (G)"
    >
      <Icon name="grid" />
    </button>
  )
}

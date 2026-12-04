"use client"

import { Icon } from "@/components/ui/icons"
import { openShortcuts } from "./global-hotkeys"

export function ShortcutsButton() {
  return (
    <button type="button" className="m-btn" onClick={openShortcuts}>
      <Icon name="keyboard" size={16} />
      Keyboard shortcuts
      <kbd className="m-kbd m-kbd-hint">?</kbd>
    </button>
  )
}

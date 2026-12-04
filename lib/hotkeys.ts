"use client"

import { useEffect, useRef } from "react"

/** True when a key press should go to a text field instead of a shortcut. */
export function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false
  if (target.isContentEditable) return true
  const tag = target.tagName
  if (tag === "TEXTAREA" || tag === "SELECT") return true
  if (tag === "INPUT") {
    const type = (target as HTMLInputElement).type
    return !["checkbox", "radio", "button", "submit", "range", "color"].includes(type)
  }
  return false
}

export type HotkeyMap = Partial<Record<string, (e: KeyboardEvent) => void>>

/**
 * Global single-key shortcuts (no modifiers). Keys are matched on `e.key`,
 * lower-cased for letters: e.g. { c: …, f: …, ArrowLeft: …, Escape: … }.
 * Ignored while typing, and while a modifier (other than Shift) is held.
 */
export function useHotkeys(map: HotkeyMap, enabled = true) {
  const ref = useRef(map)
  useEffect(() => {
    ref.current = map
  })

  useEffect(() => {
    if (!enabled) return
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return
      if (isTypingTarget(e.target)) return
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key
      const fn = ref.current[key]
      if (fn) fn(e)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [enabled])
}

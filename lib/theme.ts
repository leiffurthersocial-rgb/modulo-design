"use client"

import { useSyncExternalStore } from "react"
import { writeString } from "./storage"

export type ThemePref = "system" | "light" | "dark"

const listeners = new Set<() => void>()

function getPref(): ThemePref {
  const t = document.documentElement.dataset.theme
  return t === "light" || t === "dark" ? t : "system"
}

export function setThemePref(pref: ThemePref) {
  const root = document.documentElement
  const apply = () => {
    if (pref === "system") delete root.dataset.theme
    else root.dataset.theme = pref
  }
  // Crossfade the theme change where View Transitions are supported.
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  if (!reduce && "startViewTransition" in document) document.startViewTransition(apply)
  else apply()
  writeString("modulo:theme", pref === "system" ? null : pref)
  listeners.forEach((l) => l())
}

export function cycleTheme() {
  const order: ThemePref[] = ["system", "light", "dark"]
  setThemePref(order[(order.indexOf(getPref()) + 1) % order.length]!)
}

export function useThemePref(): ThemePref {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb)
      return () => listeners.delete(cb)
    },
    getPref,
    () => "system",
  )
}

// Grid overlay ------------------------------------------------------------

const gridListeners = new Set<() => void>()

export function toggleGrid() {
  const root = document.documentElement
  const on = root.dataset.grid !== "on"
  if (on) root.dataset.grid = "on"
  else delete root.dataset.grid
  writeString("modulo:grid", on ? "on" : null)
  gridListeners.forEach((l) => l())
}

export function useGridOn(): boolean {
  return useSyncExternalStore(
    (cb) => {
      gridListeners.add(cb)
      return () => gridListeners.delete(cb)
    },
    () => document.documentElement.dataset.grid === "on",
    () => false,
  )
}

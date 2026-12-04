"use client"

import { useCallback, useSyncExternalStore } from "react"
import { readJSON, writeJSON } from "./storage"

/** A favourited item: `style:<slug>`, `element:<slug>` or `showcase:<slug>`. */
export type FavoriteKey = `${"style" | "element" | "showcase"}:${string}`

const KEY = "modulo:favorites:v1"
const listeners = new Set<() => void>()
let cache: FavoriteKey[] | null = null
const EMPTY: FavoriteKey[] = []

function read(): FavoriteKey[] {
  if (cache === null) cache = readJSON<FavoriteKey[]>(KEY, [])
  return cache
}

function write(next: FavoriteKey[]) {
  cache = next
  writeJSON(KEY, next)
  listeners.forEach((l) => l())
}

function subscribe(cb: () => void) {
  listeners.add(cb)
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = null
      cb()
    }
  }
  window.addEventListener("storage", onStorage)
  return () => {
    listeners.delete(cb)
    window.removeEventListener("storage", onStorage)
  }
}

export function useFavorites() {
  const favorites = useSyncExternalStore(subscribe, read, () => EMPTY)
  const toggle = useCallback((key: FavoriteKey) => {
    const cur = read()
    write(cur.includes(key) ? cur.filter((k) => k !== key) : [...cur, key])
  }, [])
  const clear = useCallback(() => write([]), [])
  return { favorites, toggle, clear, has: (key: FavoriteKey) => favorites.includes(key) }
}

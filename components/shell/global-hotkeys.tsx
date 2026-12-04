"use client"

import { useEffect, useRef } from "react"
import { useHotkeys } from "@/lib/hotkeys"
import { toggleGrid } from "@/lib/theme"
import { isModuloMessage, type PreviewToParent } from "@/lib/preview-protocol"
import { openPalette } from "./command-palette"
import { Icon } from "@/components/ui/icons"

const OPEN_SHORTCUTS = "modulo:open-shortcuts"

const shortcuts: Array<{ keys: string[]; label: string }> = [
  { keys: ["⌘", "K"], label: "Search everything" },
  { keys: ["/"], label: "Search everything" },
  { keys: ["←", "→"], label: "Previous / next style (in viewers)" },
  { keys: ["⇧", "← →"], label: "Change the compared style" },
  { keys: ["C"], label: "Compare mode" },
  { keys: ["F"], label: "Fullscreen / presentation" },
  { keys: ["G"], label: "Toggle layout grid" },
  { keys: ["Esc"], label: "Close / exit fullscreen" },
  { keys: ["?"], label: "Show this list" },
]

/** App-wide shortcuts. Contextual keys (←/→, C, F) are handled by the viewers. */
export function GlobalHotkeys() {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useHotkeys({
    "/": (e) => {
      e.preventDefault()
      openPalette()
    },
    g: toggleGrid,
    "?": () => dialogRef.current?.showModal(),
  })

  // Shortcuts pressed while focus is inside a preview iframe arrive as messages.
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== window.location.origin || !isModuloMessage<PreviewToParent>(e.data)) return
      const msg = e.data
      if (msg.type !== "key") return
      if (msg.meta && msg.key === "k") openPalette()
      else if (!msg.meta && msg.key === "g") toggleGrid()
    }
    const onOpen = () => dialogRef.current?.showModal()
    window.addEventListener("message", onMessage)
    window.addEventListener(OPEN_SHORTCUTS, onOpen)
    return () => {
      window.removeEventListener("message", onMessage)
      window.removeEventListener(OPEN_SHORTCUTS, onOpen)
    }
  }, [])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="shortcuts-title"
      className="m-palette m-auto w-[min(26rem,calc(100vw-2rem))] rounded-2xl border border-line-2 bg-panel p-0 text-ink shadow-2xl backdrop:bg-black/40"
      onClick={(e) => e.target === dialogRef.current && dialogRef.current?.close()}
    >
      <div className="flex items-center justify-between border-b border-line py-2 pr-2 pl-5">
        <h2 id="shortcuts-title" className="text-sm font-semibold">
          Keyboard shortcuts
        </h2>
        <button
          type="button"
          className="m-icon-btn"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close"
        >
          <Icon name="close" />
        </button>
      </div>
      <ul className="p-3">
        {shortcuts.map((s) => (
          <li
            key={s.label + s.keys.join()}
            className="flex items-center justify-between gap-4 px-2 py-2 text-sm"
          >
            <span className="text-ink-2">{s.label}</span>
            <span className="flex gap-1">
              {s.keys.map((k) => (
                <kbd key={k} className="m-kbd">
                  {k}
                </kbd>
              ))}
            </span>
          </li>
        ))}
      </ul>
    </dialog>
  )
}

export function openShortcuts() {
  window.dispatchEvent(new Event(OPEN_SHORTCUTS))
}

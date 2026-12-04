"use client"

import { useEffect, useRef } from "react"
import { usePathname, useRouter } from "next/navigation"
import { isTypingTarget } from "@/lib/hotkeys"
import {
  FORWARDED_KEYS,
  isModuloMessage,
  isSitePage,
  type ParentToPreview,
  type PreviewToParent,
} from "@/lib/preview-protocol"
import { applyStyle } from "@/lib/style-rules"

function post(msg: PreviewToParent) {
  if (window.parent !== window) window.parent.postMessage(msg, window.location.origin)
}

/**
 * Lives inside every preview iframe. Receives style/page changes from Modulo and
 * forwards shortcuts, swipes and navigations back out — events inside an iframe
 * never reach the parent document.
 */
export function PreviewBridge() {
  const router = useRouter()
  const pathname = usePathname()
  const first = useRef(true)

  // Report in-frame navigations (after the first render, which is "ready").
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    post({ source: "modulo", type: "navigated", path: pathname })
  }, [pathname])

  useEffect(() => {
    const root = document.documentElement
    let morphTimer = 0

    const onMessage = (e: MessageEvent) => {
      if (e.origin !== window.location.origin || !isModuloMessage<ParentToPreview>(e.data)) return
      const msg = e.data
      if (msg.type === "set-style" && msg.style !== root.dataset.style) {
        if (msg.morph && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          root.dataset.morph = ""
          window.clearTimeout(morphTimer)
          morphTimer = window.setTimeout(() => delete root.dataset.morph, 700)
        }
        applyStyle(root, msg.style)
      } else if (msg.type === "navigate" && isSitePage(msg.page)) {
        const target = `/preview/site/${msg.page}`
        if (window.location.pathname !== target) {
          router.push(`${target}?style=${root.dataset.style ?? ""}`, { scroll: true })
        }
      }
    }

    const onKey = (e: KeyboardEvent) => {
      if (window.parent === window || e.defaultPrevented || isTypingTarget(e.target)) return
      // Esc belongs to the demo while it has something open (dialog, popover, menu).
      if (e.key === "Escape" && demoHasOpenLayer()) return
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key
      const meta = e.metaKey || e.ctrlKey
      if (meta && key === "k") {
        e.preventDefault()
        post({ source: "modulo", type: "key", key, meta: true, shift: e.shiftKey })
      } else if (!meta && !e.altKey && FORWARDED_KEYS.includes(key)) {
        if (key === "ArrowLeft" || key === "ArrowRight") e.preventDefault()
        post({ source: "modulo", type: "key", key, meta: false, shift: e.shiftKey })
      }
    }

    // Swipe: a quick, mostly-horizontal touch stroke. Never preventDefault —
    // vertical scrolling and pinch-zoom stay native.
    let start: { x: number; y: number; t: number } | null = null
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "touch" && e.isPrimary)
        start = { x: e.clientX, y: e.clientY, t: e.timeStamp }
    }
    const onUp = (e: PointerEvent) => {
      if (!start || e.pointerType !== "touch") return
      const dx = e.clientX - start.x
      const dy = e.clientY - start.y
      const dt = e.timeStamp - start.t
      start = null
      // Ignore swipes that began inside a horizontal scroller (e.g. a gallery).
      if (e.target instanceof Element && e.target.closest("[data-swipe-ignore]")) return
      if (Math.abs(dx) > 70 && Math.abs(dy) < Math.abs(dx) * 0.5 && dt < 600) {
        post({ source: "modulo", type: "swipe", dir: dx < 0 ? 1 : -1 })
      }
    }
    const onCancel = () => (start = null)

    window.addEventListener("message", onMessage)
    window.addEventListener("keydown", onKey)
    window.addEventListener("pointerdown", onDown, { passive: true })
    window.addEventListener("pointerup", onUp, { passive: true })
    window.addEventListener("pointercancel", onCancel, { passive: true })
    post({ source: "modulo", type: "ready", path: window.location.pathname })
    return () => {
      window.removeEventListener("message", onMessage)
      window.removeEventListener("keydown", onKey)
      window.removeEventListener("pointerdown", onDown)
      window.removeEventListener("pointerup", onUp)
      window.removeEventListener("pointercancel", onCancel)
      window.clearTimeout(morphTimer)
    }
  }, [router])

  return null
}

function demoHasOpenLayer(): boolean {
  if (document.querySelector("dialog[open], [aria-expanded='true'][aria-controls]")) return true
  try {
    return !!document.querySelector(":popover-open")
  } catch {
    return false
  }
}

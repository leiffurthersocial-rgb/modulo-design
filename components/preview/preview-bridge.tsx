"use client"

import { useEffect } from "react"
import { isTypingTarget } from "@/lib/hotkeys"
import {
  FORWARDED_KEYS,
  isModuloMessage,
  type ParentToPreview,
  type PreviewToParent,
} from "@/lib/preview-protocol"
import { readyStyles } from "@/lib/registry/styles"

const known = new Set(readyStyles.map((s) => s.slug))

/**
 * Lives inside every preview iframe. Receives style changes from Modulo and
 * forwards shortcuts + horizontal swipes back out, because events inside an
 * iframe never reach the parent document.
 */
export function PreviewBridge() {
  useEffect(() => {
    const framed = window.parent !== window
    const post = (msg: PreviewToParent) => {
      if (framed) window.parent.postMessage(msg, window.location.origin)
    }

    const onMessage = (e: MessageEvent) => {
      if (e.origin !== window.location.origin || !isModuloMessage<ParentToPreview>(e.data)) return
      if (e.data.type === "set-style" && known.has(e.data.style)) {
        document.documentElement.dataset.style = e.data.style
      }
    }

    const onKey = (e: KeyboardEvent) => {
      if (!framed || isTypingTarget(e.target)) return
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key
      const meta = e.metaKey || e.ctrlKey
      if (meta && key === "k") {
        e.preventDefault()
        post({ source: "modulo", type: "key", key, meta: true })
      } else if (!meta && !e.altKey && FORWARDED_KEYS.includes(key)) {
        post({ source: "modulo", type: "key", key, meta: false })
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
    post({ source: "modulo", type: "ready" })
    return () => {
      window.removeEventListener("message", onMessage)
      window.removeEventListener("keydown", onKey)
      window.removeEventListener("pointerdown", onDown)
      window.removeEventListener("pointerup", onUp)
      window.removeEventListener("pointercancel", onCancel)
    }
  }, [])

  return null
}

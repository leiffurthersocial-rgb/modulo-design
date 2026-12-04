"use client"

import { useState } from "react"
import { Icon } from "./icons"

export function CopyButton({ text, label = "Copy" }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <button
      type="button"
      className="m-btn h-9 min-h-0 border-transparent px-3 text-xs"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text)
        } catch {
          // Clipboard blocked (e.g. insecure context): fall back to a hidden textarea.
          const ta = document.createElement("textarea")
          ta.value = text
          ta.setAttribute("readonly", "")
          ta.style.position = "fixed"
          ta.style.opacity = "0"
          document.body.append(ta)
          ta.select()
          document.execCommand("copy")
          ta.remove()
        }
        setCopied(true)
        window.setTimeout(() => setCopied(false), 1600)
      }}
      aria-live="polite"
    >
      <Icon name={copied ? "check" : "copy"} size={14} />
      {copied ? "Copied" : label}
    </button>
  )
}

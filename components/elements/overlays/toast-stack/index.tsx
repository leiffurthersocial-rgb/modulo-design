"use client"

/**
 * Toast stack — notifications announced through a polite live region, stacked
 * with depth (transform + opacity only). Auto-dismiss pauses on hover, focus
 * and touch; each toast can be swiped sideways or closed with its button.
 */
import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react"

type Toast = { id: number; title: string; body?: string; tone: "neutral" | "success" | "error" }
let seq = 0

function ToastItem({
  t,
  index,
  expanded,
  onClose,
}: {
  t: Toast
  index: number
  expanded: boolean
  onClose: () => void
}) {
  const ref = useRef<HTMLLIElement>(null)
  const start = useRef<number | null>(null)

  const down = (e: PointerEvent<HTMLLIElement>) => {
    if ((e.target as HTMLElement).closest("button")) return
    start.current = e.clientX
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const move = (e: PointerEvent) => {
    if (start.current == null || !ref.current) return
    ref.current.style.translate = `${e.clientX - start.current}px 0`
  }
  const up = (e: PointerEvent) => {
    if (start.current == null || !ref.current) return
    const dx = e.clientX - start.current
    start.current = null
    if (Math.abs(dx) > 90) onClose()
    else ref.current.style.translate = ""
  }

  const y = expanded ? `calc(${-index} * (100% + 0.5rem))` : `${-index * 12}px`
  const scale = expanded ? 1 : 1 - index * 0.05

  return (
    <li
      ref={ref}
      role="status"
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      style={{
        transform: `translateY(${y}) scale(${scale})`,
        zIndex: 10 - index,
        opacity: index > 2 ? 0 : 1,
      }}
      className="absolute inset-x-0 bottom-0 flex touch-pan-y items-start gap-3 rounded-s-lg bg-s-surface p-4 shadow-s-lg transition-[transform,opacity] duration-300 ease-s s-line motion-safe:animate-[toast-in_300ms_var(--s-ease)]"
    >
      <span
        aria-hidden="true"
        className={`mt-1 size-2.5 shrink-0 rounded-full ${t.tone === "success" ? "bg-s-accent" : t.tone === "error" ? "bg-s-accent-2" : "bg-s-muted"}`}
      />
      <div className="min-w-0 flex-1">
        <p className="font-semibold">{t.title}</p>
        {t.body && <p className="text-sm text-s-muted">{t.body}</p>}
      </div>
      <button
        type="button"
        onClick={onClose}
        aria-label="Dismiss"
        className="-m-2 grid size-11 shrink-0 place-items-center rounded-s-btn text-s-muted s-focus hover:text-s-fg"
      >
        ✕
      </button>
    </li>
  )
}

export function ToastStack({
  toasts,
  onClose,
  duration = 5000,
}: {
  toasts: Toast[]
  onClose: (id: number) => void
  duration?: number
}) {
  const [hold, setHold] = useState(false)
  const newest = toasts[toasts.length - 1]

  useEffect(() => {
    if (!newest || hold) return
    const t = setTimeout(() => onClose(newest.id), duration)
    return () => clearTimeout(t)
  }, [newest, hold, duration, onClose])

  return (
    <section
      aria-label="Notifications"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex justify-center p-4 pb-[max(1rem,env(safe-area-inset-bottom))]"
    >
      <ol
        aria-live="polite"
        onPointerEnter={() => setHold(true)}
        onPointerLeave={() => setHold(false)}
        onFocus={() => setHold(true)}
        onBlur={() => setHold(false)}
        className="pointer-events-auto relative h-20 w-full max-w-sm"
      >
        {[...toasts].reverse().map((t, i) => (
          <ToastItem key={t.id} t={t} index={i} expanded={hold} onClose={() => onClose(t.id)} />
        ))}
      </ol>
      <style>{`@keyframes toast-in { from { opacity: 0; translate: 0 100% } }`}</style>
    </section>
  )
}

const samples: Omit<Toast, "id">[] = [
  { title: "Saved", body: "All changes are synced.", tone: "success" },
  { title: "Link copied", tone: "neutral" },
  { title: "Upload failed", body: "The file is over 50 MB.", tone: "error" },
  { title: "Invite sent", body: "Ada will get an email shortly.", tone: "success" },
]

export default function Demo({ variant = "stacked" }: { variant?: string }) {
  const [toasts, setToasts] = useState<Toast[]>([])
  const close = useCallback((id: number) => setToasts((ts) => ts.filter((t) => t.id !== id)), [])
  const push = () => {
    const s = samples[seq % samples.length]!
    const id = seq++
    setToasts((ts) => [...ts, { ...s, id }].slice(variant === "single" ? -1 : -5))
  }
  return (
    <div className="grid min-h-full grid-cols-[minmax(0,1fr)] place-items-center p-10 pb-40 font-s-body text-s-fg">
      <div className="grid justify-items-center gap-3 text-center">
        <button type="button" onClick={push} className="s-btn s-btn-primary">
          Show a toast
        </button>
        <p className="max-w-xs text-sm text-s-muted">
          Add a few. Hover, tap or focus the stack to fan it out; swipe one sideways to dismiss.
        </p>
      </div>
      <ToastStack toasts={toasts} onClose={close} />
    </div>
  )
}

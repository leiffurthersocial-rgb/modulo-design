"use client"

/**
 * Bottom sheet — a native modal <dialog> that slides up from the bottom edge
 * and can be dragged down to dismiss (velocity-aware) from its grab handle.
 * Respects safe areas; keyboard users close it with Esc or the Done button.
 */
import { useRef, type PointerEvent, type ReactNode } from "react"

export function BottomSheet({
  trigger,
  title,
  children,
  tall = false,
}: {
  trigger: string
  title: string
  children: ReactNode
  tall?: boolean
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const drag = useRef<{ y: number; t: number; dy: number } | null>(null)

  const close = () => {
    const d = ref.current
    if (!d) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return d.close()
    d.dataset.closing = ""
    setTimeout(() => {
      delete d.dataset.closing
      if (panel.current) panel.current.style.transform = ""
      d.close()
    }, 220)
  }

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { y: e.clientY, t: performance.now(), dy: 0 }
    if (panel.current) panel.current.style.transition = "none"
  }
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (!d || !panel.current) return
    d.dy = Math.max(0, e.clientY - d.y)
    panel.current.style.transform = `translateY(${d.dy}px)`
  }
  const onUp = () => {
    const d = drag.current
    drag.current = null
    if (!d || !panel.current) return
    panel.current.style.transition = ""
    const velocity = d.dy / (performance.now() - d.t)
    if (d.dy > panel.current.offsetHeight * 0.35 || velocity > 0.6) close()
    else panel.current.style.transform = ""
  }

  return (
    <>
      <button
        type="button"
        onClick={() => ref.current?.showModal()}
        className="s-btn s-btn-primary"
      >
        {trigger}
      </button>
      <dialog
        ref={ref}
        aria-labelledby="sheet-title"
        onClick={(e) => e.target === e.currentTarget && close()}
        onCancel={(e) => {
          e.preventDefault()
          close()
        }}
        className="sheet mx-auto mt-auto mb-0 w-full max-w-lg overflow-visible bg-transparent p-0 text-s-fg backdrop:bg-black/40"
      >
        <div
          ref={panel}
          className={`sheet-panel flex flex-col rounded-t-s-lg !border-b-0 bg-s-surface pb-[max(1rem,env(safe-area-inset-bottom))] shadow-s-lg s-line ${tall ? "h-[85dvh]" : "max-h-[85dvh]"}`}
        >
          <div
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            className="grid cursor-grab touch-none place-items-center pt-2 pb-1 active:cursor-grabbing"
            aria-hidden="true"
          >
            <span className="h-1.5 w-10 rounded-full bg-s-border" />
          </div>
          <div className="flex items-center justify-between gap-4 px-5 pb-2">
            <h2 id="sheet-title" className="font-s-display text-lg font-semibold">
              {title}
            </h2>
            <button type="button" onClick={close} className="s-btn s-btn-ghost -mr-3">
              Done
            </button>
          </div>
          <div className="overflow-y-auto overscroll-contain px-5">{children}</div>
        </div>
      </dialog>
      <style>{`
        .sheet-panel { transition: transform 260ms var(--s-ease); }
        .sheet[open] .sheet-panel { animation: sheet-up 320ms var(--s-ease); }
        .sheet[data-closing] .sheet-panel { transform: translateY(100%) !important; }
        .sheet[open]::backdrop { animation: sheet-fade 260ms ease; }
        .sheet[data-closing]::backdrop { opacity: 0; transition: opacity 220ms; }
        @keyframes sheet-up { from { transform: translateY(100%) } }
        @keyframes sheet-fade { from { opacity: 0 } }
        @media (prefers-reduced-motion: reduce) { .sheet[open] .sheet-panel, .sheet[open]::backdrop { animation: none } }
      `}</style>
    </>
  )
}

const share = ["Copy link", "Messages", "Mail", "Notes", "Print", "Save to Files"]

export default function Demo({ variant = "actions" }: { variant?: string }) {
  return (
    <div className="grid min-h-full grid-cols-[minmax(0,1fr)] place-items-center p-10 font-s-body text-s-fg">
      {variant === "actions" ? (
        <BottomSheet trigger="Share" title="Share “Field notes”">
          <ul className="grid grid-cols-3 gap-3 py-3">
            {share.map((s) => (
              <li key={s}>
                <button
                  type="button"
                  className="flex w-full flex-col items-center gap-2 rounded-s p-2 text-xs s-focus"
                >
                  <span
                    aria-hidden="true"
                    className="grid size-12 place-items-center rounded-s bg-s-surface-2 font-s-display text-lg"
                  >
                    {s[0]}
                  </span>
                  {s}
                </button>
              </li>
            ))}
          </ul>
        </BottomSheet>
      ) : (
        <BottomSheet trigger="Open details" title="Order #1042" tall>
          {Array.from({ length: 14 }, (_, i) => (
            <p
              key={i}
              className="flex min-h-11 items-center justify-between border-b border-s-border/60 text-sm"
            >
              <span>Item {i + 1}</span>
              <span className="text-s-muted tabular-nums">${(12 + i * 3).toFixed(2)}</span>
            </p>
          ))}
        </BottomSheet>
      )}
    </div>
  )
}

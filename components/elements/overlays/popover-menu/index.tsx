"use client"

/**
 * Popover menu — the WAI-ARIA menu button pattern on top of the native Popover
 * API (top layer, light dismiss) with CSS anchor positioning where supported.
 * ↑/↓/Home/End move between items, Esc closes and returns focus.
 */
import { useId, useRef, type KeyboardEvent, type ReactNode } from "react"

type Item = { label: string; icon?: ReactNode; danger?: boolean; shortcut?: string } | "separator"

export function PopoverMenu({
  label,
  items,
  onSelect,
}: {
  label: ReactNode
  items: Item[]
  onSelect?: (item: string) => void
}) {
  const id = useId().replace(/:/g, "")
  const menu = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)

  const focusItem = (i: number | "first" | "last") => {
    const els = [...(menu.current?.querySelectorAll<HTMLElement>("[role=menuitem]") ?? [])]
    const idx = i === "first" ? 0 : i === "last" ? els.length - 1 : (i + els.length) % els.length
    els[idx]?.focus()
  }

  const onKey = (e: KeyboardEvent) => {
    const els = [...(menu.current?.querySelectorAll<HTMLElement>("[role=menuitem]") ?? [])]
    const cur = els.indexOf(document.activeElement as HTMLElement)
    const map: Record<string, () => void> = {
      ArrowDown: () => focusItem(cur + 1),
      ArrowUp: () => focusItem(cur - 1),
      Home: () => focusItem("first"),
      End: () => focusItem("last"),
    }
    if (map[e.key]) {
      e.preventDefault()
      e.stopPropagation()
      map[e.key]!()
    }
  }

  return (
    <div className="relative">
      <button
        ref={button}
        type="button"
        popoverTarget={`menu-${id}`}
        aria-haspopup="menu"
        aria-controls={`menu-${id}`}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault()
            menu.current?.showPopover()
            focusItem(e.key === "ArrowDown" ? "first" : "last")
          }
        }}
        style={{ ["anchorName" as string]: `--menu-${id}` }}
        className="s-btn s-btn-secondary"
      >
        {label}
      </button>
      <div
        ref={menu}
        id={`menu-${id}`}
        popover="auto"
        role="menu"
        aria-label="Actions"
        onKeyDown={onKey}
        onToggle={(e) => {
          const open = (e as unknown as { newState: string }).newState === "open"
          button.current?.setAttribute("aria-expanded", String(open))
          if (open) requestAnimationFrame(() => focusItem("first"))
        }}
        style={{ ["positionAnchor" as string]: `--menu-${id}` }}
        className="pop m-0 w-60 rounded-s-lg bg-s-surface p-1 text-s-fg shadow-s-lg s-line"
      >
        {items.map((it, i) =>
          it === "separator" ? (
            <div key={i} role="separator" className="my-1 h-px bg-s-border" />
          ) : (
            <button
              key={it.label}
              type="button"
              role="menuitem"
              tabIndex={-1}
              onClick={() => {
                onSelect?.(it.label)
                menu.current?.hidePopover()
                button.current?.focus()
              }}
              className={`flex min-h-11 w-full items-center gap-3 rounded-s-sm px-3 text-left text-sm outline-none hover:bg-s-surface-2 focus-visible:bg-s-surface-2 focus-visible:ring-2 focus-visible:ring-s-ring ${it.danger ? "font-semibold" : ""}`}
            >
              {it.icon && (
                <span
                  aria-hidden="true"
                  className={`w-4 text-center ${it.danger ? "text-s-accent" : "text-s-muted"}`}
                >
                  {it.icon}
                </span>
              )}
              <span className="flex-1">{it.label}</span>
              {it.shortcut && <kbd className="font-s-mono text-xs text-s-muted">{it.shortcut}</kbd>}
            </button>
          ),
        )}
      </div>
      <style>{`
        .pop { position: fixed; inset: auto; top: 50%; left: 50%; translate: -50% -50%; }
        @supports (position-anchor: --a) {
          .pop { translate: none; top: anchor(bottom); left: anchor(left); margin-top: 6px; position-try-fallbacks: flip-block, flip-inline; }
        }
        .pop:popover-open { animation: pop-in 160ms var(--s-ease); }
        @keyframes pop-in { from { opacity: 0; transform: translateY(-4px) scale(.98) } }
        @media (prefers-reduced-motion: reduce) { .pop:popover-open { animation: none } }
      `}</style>
    </div>
  )
}

export default function Demo({ variant = "actions" }: { variant?: string }) {
  const items: Item[] =
    variant === "simple"
      ? [{ label: "Edit" }, { label: "Duplicate" }, { label: "Archive" }]
      : [
          { label: "Rename", icon: "✎", shortcut: "R" },
          { label: "Duplicate", icon: "⧉", shortcut: "D" },
          { label: "Move to…", icon: "→" },
          "separator",
          { label: "Delete", icon: "✕", danger: true, shortcut: "⌫" },
        ]
  return (
    <div className="grid min-h-full grid-cols-[minmax(0,1fr)] place-items-start justify-center p-10 pt-14 font-s-body text-s-fg">
      <PopoverMenu
        label={
          <>
            Options <span aria-hidden="true">▾</span>
          </>
        }
        items={items}
      />
    </div>
  )
}

"use client"

/**
 * Custom select — the WAI-ARIA select-only combobox pattern: a button opens a
 * listbox; ↑/↓/Home/End move, Enter/Space choose, Esc closes, and typing jumps
 * to a match. Options are 44px tall and the list closes on outside tap.
 */
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react"

type Option = { value: string; label: string; hint?: string; swatch?: string }

export function CustomSelect({
  label,
  options,
  defaultValue,
}: {
  label: string
  options: Option[]
  defaultValue?: string
}) {
  const id = useId()
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState(defaultValue ?? options[0]!.value)
  const [active, setActive] = useState(0)
  const root = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const typed = useRef({ text: "", at: 0 })
  const selected = options.find((o) => o.value === value)!

  useEffect(() => {
    if (!open) return
    const close = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false)
    document.addEventListener("pointerdown", close)
    return () => document.removeEventListener("pointerdown", close)
  }, [open])

  useEffect(() => {
    if (open)
      (listRef.current?.children[active] as HTMLElement | undefined)?.scrollIntoView({
        block: "nearest",
      })
  }, [active, open])

  const openList = () => {
    setActive(options.findIndex((o) => o.value === value))
    setOpen(true)
  }
  const choose = (i: number) => {
    setValue(options[i]!.value)
    setOpen(false)
  }

  const onKey = (e: KeyboardEvent) => {
    const last = options.length - 1
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
        e.preventDefault()
        openList()
      }
      return
    }
    const handled: Record<string, () => void> = {
      ArrowDown: () => setActive((a) => Math.min(a + 1, last)),
      ArrowUp: () => setActive((a) => Math.max(a - 1, 0)),
      Home: () => setActive(0),
      End: () => setActive(last),
      Enter: () => choose(active),
      " ": () => choose(active),
      Escape: () => setOpen(false),
      Tab: () => choose(active),
    }
    if (handled[e.key]) {
      if (e.key !== "Tab") e.preventDefault()
      e.stopPropagation()
      handled[e.key]!()
      return
    }
    if (e.key.length === 1) {
      const now = Date.now()
      typed.current = {
        text: (now - typed.current.at > 600 ? "" : typed.current.text) + e.key.toLowerCase(),
        at: now,
      }
      const i = options.findIndex((o) => o.label.toLowerCase().startsWith(typed.current.text))
      if (i >= 0) setActive(i)
    }
  }

  return (
    <div ref={root} className="relative w-full max-w-xs">
      <span id={`${id}-label`} className="mb-2 block text-sm font-semibold">
        {label}
      </span>
      <button
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-labelledby={`${id}-label ${id}-value`}
        aria-activedescendant={open ? `${id}-opt-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKey}
        className="flex min-h-11 w-full items-center gap-2 rounded-s-btn bg-s-surface px-3 text-left s-focus s-line"
      >
        {selected.swatch && (
          <span
            aria-hidden="true"
            className="size-4 rounded-full"
            style={{ background: selected.swatch }}
          />
        )}
        <span id={`${id}-value`} className="flex-1 truncate">
          {selected.label}
        </span>
        <svg
          viewBox="0 0 20 20"
          className={`size-4 text-s-muted transition-transform duration-s ${open ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M5 8l5 5 5-5" />
        </svg>
      </button>
      <ul
        ref={listRef}
        id={`${id}-list`}
        role="listbox"
        aria-labelledby={`${id}-label`}
        hidden={!open}
        className="absolute inset-x-0 top-full z-20 mt-2 max-h-64 origin-top animate-[select-in_160ms_var(--s-ease)] overflow-auto overscroll-contain rounded-s-lg bg-s-surface p-1 shadow-s-lg s-line motion-reduce:animate-none"
      >
        {options.map((o, i) => (
          <li
            key={o.value}
            id={`${id}-opt-${i}`}
            role="option"
            aria-selected={o.value === value}
            onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
            onClick={() => choose(i)}
            className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-s-sm px-3 text-sm ${i === active ? "bg-s-surface-2" : ""}`}
          >
            {o.swatch && (
              <span
                aria-hidden="true"
                className="size-4 shrink-0 rounded-full"
                style={{ background: o.swatch }}
              />
            )}
            <span className="flex-1">
              {o.label}
              {o.hint && <span className="block text-xs text-s-muted">{o.hint}</span>}
            </span>
            {o.value === value && (
              <svg
                viewBox="0 0 20 20"
                className="size-4 text-s-accent"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                aria-hidden="true"
              >
                <path d="M4 10l4 4 8-8" />
              </svg>
            )}
          </li>
        ))}
      </ul>
      <style>{`@keyframes select-in { from { opacity: 0; transform: translateY(-4px) scale(.98) } }`}</style>
    </div>
  )
}

const plain: Option[] = [
  "Lisbon",
  "Oslo",
  "Kyoto",
  "Montréal",
  "Valparaíso",
  "Cape Town",
  "Hobart",
].map((c) => ({ value: c, label: c }))
const swatches: Option[] = [
  { value: "ember", label: "Ember", swatch: "#e4572e" },
  { value: "moss", label: "Moss", swatch: "#4a7c59" },
  { value: "tide", label: "Tide", swatch: "#2e6fb5" },
  { value: "dune", label: "Dune", swatch: "#d9b26f" },
]
const rich: Option[] = [
  { value: "viewer", label: "Viewer", hint: "Can read and comment" },
  { value: "editor", label: "Editor", hint: "Can change anything" },
  { value: "admin", label: "Admin", hint: "Can manage members and billing" },
]

export default function Demo({ variant = "plain" }: { variant?: string }) {
  return (
    <div className="grid min-h-full grid-cols-[minmax(0,1fr)] place-items-start justify-center p-10 pt-16 font-s-body text-s-fg">
      {variant === "plain" && (
        <CustomSelect label="Studio location" options={plain} defaultValue="Kyoto" />
      )}
      {variant === "swatch" && <CustomSelect label="Finish" options={swatches} />}
      {variant === "rich" && <CustomSelect label="Role" options={rich} defaultValue="editor" />}
    </div>
  )
}

"use client"

import Fuse from "fuse.js"
import { useRouter } from "next/navigation"
import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react"
import { Icon } from "@/components/ui/icons"
import { buildSearchIndex, type SearchItem, type SearchKind } from "@/lib/search-index"
import { cycleTheme, toggleGrid } from "@/lib/theme"
import { readyStyles } from "@/lib/registry/styles"
import { cn } from "@/lib/cn"

export const OPEN_PALETTE_EVENT = "modulo:open-palette"

export function openPalette() {
  window.dispatchEvent(new Event(OPEN_PALETTE_EVENT))
}

type Action = SearchItem & { run: () => void }

const kindLabel: Record<SearchKind, string> = {
  page: "Page",
  style: "Style",
  element: "Element",
  showcase: "Showcase",
  category: "Category",
  action: "Action",
}

export function CommandPalette() {
  const router = useRouter()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const [query, setQuery] = useState("")
  const [active, setActive] = useState(0)
  const listId = useId()

  const index = useMemo(() => buildSearchIndex(), [])
  const fuse = useMemo(
    () =>
      new Fuse(index, {
        keys: [
          { name: "title", weight: 3 },
          { name: "keywords", weight: 1.5 },
          { name: "subtitle", weight: 1 },
        ],
        threshold: 0.38,
        ignoreLocation: true,
      }),
    [index],
  )

  const actions = useMemo<Action[]>(
    () => [
      {
        id: "action:theme",
        kind: "action",
        title: "Toggle theme",
        subtitle: "System → Light → Dark",
        href: "",
        keywords: ["dark", "light", "mode"],
        run: cycleTheme,
      },
      {
        id: "action:grid",
        kind: "action",
        title: "Toggle layout grid",
        subtitle: "Show the 12-column modular grid (G)",
        href: "",
        keywords: ["columns", "baseline"],
        run: toggleGrid,
      },
      {
        id: "action:random",
        kind: "action",
        title: "Surprise me",
        subtitle: "Open a random style",
        href: "",
        keywords: ["random", "shuffle"],
        run: () => {
          const s = readyStyles[Math.floor(Math.random() * readyStyles.length)]
          if (s) router.push(`/styles/${s.slug}`)
        },
      },
    ],
    [router],
  )

  const results: Array<SearchItem | Action> = useMemo(() => {
    const q = query.trim()
    if (!q) {
      return [
        ...index.filter((i) => i.kind === "page"),
        ...index.filter(
          (i) => i.kind === "style" && readyStyles.some((s) => `style:${s.slug}` === i.id),
        ),
        ...actions,
      ]
    }
    const actionHits = actions.filter((a) =>
      [a.title, ...a.keywords].some((t) => t.toLowerCase().includes(q.toLowerCase())),
    )
    return [...fuse.search(q, { limit: 30 }).map((r) => r.item), ...actionHits]
  }, [query, fuse, index, actions])

  const open = useCallback(() => {
    const d = dialogRef.current
    if (!d || d.open) return
    setQuery("")
    setActive(0)
    d.showModal()
    // iPad: focusing inside the same gesture keeps the software keyboard behaviour predictable.
    inputRef.current?.focus()
  }, [])

  const close = useCallback(() => dialogRef.current?.close(), [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        if (dialogRef.current?.open) close()
        else open()
      }
    }
    window.addEventListener("keydown", onKey)
    window.addEventListener(OPEN_PALETTE_EVENT, open)
    return () => {
      window.removeEventListener("keydown", onKey)
      window.removeEventListener(OPEN_PALETTE_EVENT, open)
    }
  }, [open, close])

  const select = (item: SearchItem | Action) => {
    close()
    if ("run" in item) item.run()
    else router.push(item.href)
  }

  // Keep the active option in view while arrowing.
  useEffect(() => {
    listRef.current
      ?.querySelector<HTMLElement>(`[data-index="${active}"]`)
      ?.scrollIntoView({ block: "nearest" })
  }, [active])

  const onInputKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault()
      setActive((a) => Math.min(a + 1, results.length - 1))
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      setActive((a) => Math.max(a - 1, 0))
    } else if (e.key === "Enter") {
      e.preventDefault()
      const item = results[active]
      if (item) select(item)
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label="Search Modulo"
      className="m-palette m-0 mx-auto mt-[min(12vh,7rem)] w-[min(40rem,calc(100vw-2rem))] max-w-none overflow-hidden rounded-2xl border border-line-2 bg-panel p-0 text-ink shadow-2xl backdrop:bg-black/40 backdrop:backdrop-blur-[2px]"
      onClick={(e) => {
        // Tap on the backdrop closes.
        if (e.target === dialogRef.current) close()
      }}
    >
      <div className="flex items-center gap-3 border-b border-line px-4">
        <Icon name="search" className="shrink-0 text-ink-3" />
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setActive(0)
          }}
          onKeyDown={onInputKey}
          role="combobox"
          aria-expanded="true"
          aria-controls={listId}
          aria-activedescendant={results[active] ? `${listId}-${active}` : undefined}
          aria-autocomplete="list"
          placeholder="Search styles, elements, showcases…"
          className="h-14 w-full bg-transparent text-base outline-none placeholder:text-ink-3"
          autoComplete="off"
          spellCheck={false}
          enterKeyHint="go"
        />
        <button
          type="button"
          onClick={close}
          className="m-kbd m-kbd-hint shrink-0"
          aria-label="Close search"
        >
          esc
        </button>
        <button
          type="button"
          onClick={close}
          className="m-icon-btn shrink-0 [@media(hover:hover)]:hidden"
          aria-label="Close search"
        >
          <Icon name="close" />
        </button>
      </div>
      <ul
        ref={listRef}
        id={listId}
        role="listbox"
        aria-label="Results"
        className="max-h-[min(60vh,28rem)] overflow-y-auto overscroll-contain p-2"
      >
        {results.length === 0 && (
          <li className="px-3 py-8 text-center text-sm text-ink-3">Nothing matches “{query}”.</li>
        )}
        {results.map((item, i) => (
          <li
            key={item.id}
            id={`${listId}-${i}`}
            data-index={i}
            role="option"
            aria-selected={i === active}
            onPointerMove={() => setActive(i)}
            onClick={() => select(item)}
            className={cn(
              "flex min-h-12 cursor-pointer items-center gap-3 rounded-xl px-3 py-2",
              i === active && "bg-panel-2",
            )}
          >
            <span className="m-meta w-16 shrink-0">{kindLabel[item.kind]}</span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium">{item.title}</span>
              <span className="block truncate text-xs text-ink-3">{item.subtitle}</span>
            </span>
            {i === active && <Icon name="arrowRight" size={16} className="shrink-0 text-ink-3" />}
          </li>
        ))}
      </ul>
      <div className="m-kbd-hint flex items-center gap-4 border-t border-line px-4 py-2.5 text-xs text-ink-3">
        <span className="flex items-center gap-1.5">
          <kbd className="m-kbd">↑</kbd>
          <kbd className="m-kbd">↓</kbd> navigate
        </span>
        <span className="flex items-center gap-1.5">
          <kbd className="m-kbd">↵</kbd> open
        </span>
        <span className="ml-auto flex items-center gap-1.5">
          <kbd className="m-kbd">⌘</kbd>
          <kbd className="m-kbd">K</kbd> toggle
        </span>
      </div>
    </dialog>
  )
}

export function SearchButton({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <button type="button" className="m-icon-btn" onClick={openPalette} aria-label="Search (⌘K)">
        <Icon name="search" />
      </button>
    )
  }
  return (
    <button
      type="button"
      onClick={openPalette}
      className="m-target flex h-9 items-center gap-2 rounded-full border border-line bg-panel pr-2 pl-3 text-sm text-ink-3 transition-colors hover:border-line-2"
      aria-label="Search (⌘K)"
    >
      <Icon name="search" size={16} />
      <span className="pr-6">Search</span>
      <span className="m-kbd-hint flex gap-0.5">
        <kbd className="m-kbd">⌘</kbd>
        <kbd className="m-kbd">K</kbd>
      </span>
    </button>
  )
}

"use client"

/**
 * Sidebar — collapsible app navigation. Groups are native <details>, the rail
 * collapses to icons (labels stay available as aria-labels and tooltips on
 * focus), and the width animates with a transform-friendly grid track.
 */
import { useState } from "react"

const groups = [
  {
    name: "Workspace",
    items: [
      { label: "Dashboard", icon: "M4 13h6V4H4zm10 7h6v-9h-6zM4 20h6v-4H4zm10-16v4h6V4z" },
      { label: "Projects", icon: "M3 7h7l2 2h9v10H3z" },
      { label: "Calendar", icon: "M4 6h16v14H4zM4 10h16M9 3v4m6-4v4" },
    ],
  },
  {
    name: "Team",
    items: [
      {
        label: "Members",
        icon: "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm-6 9a6 6 0 0 1 12 0M17 11a3 3 0 1 0-1-5.8M21 20a6 6 0 0 0-4-5.6",
      },
      {
        label: "Settings",
        icon: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM4 12h2m12 0h2M12 4v2m0 12v2",
      },
    ],
  },
]

export function Sidebar({ collapsed: initial = false }: { collapsed?: boolean }) {
  const [collapsed, setCollapsed] = useState(initial)
  const [active, setActive] = useState("Dashboard")

  return (
    <aside
      className={`flex h-full flex-col border-r-[length:max(1px,var(--s-border-width))] border-s-border bg-s-surface transition-[width] duration-s ease-s ${
        collapsed ? "w-[4.5rem]" : "w-60"
      }`}
    >
      <div className="flex h-16 items-center gap-2 px-3">
        <span aria-hidden="true" className="ml-2 size-6 shrink-0 rounded-s-sm bg-s-accent" />
        {!collapsed && <span className="truncate font-s-display font-bold">Northwind</span>}
        <button
          type="button"
          aria-expanded={!collapsed}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          onClick={() => setCollapsed((c) => !c)}
          className={`grid size-11 shrink-0 place-items-center rounded-s-btn text-s-muted s-focus hover:bg-s-surface-2 hover:text-s-fg ${collapsed ? "hidden" : "ml-auto"}`}
        >
          <svg
            viewBox="0 0 24 24"
            className="size-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M15 6l-6 6 6 6" />
          </svg>
        </button>
      </div>
      {collapsed && (
        <button
          type="button"
          aria-expanded={false}
          aria-label="Expand sidebar"
          onClick={() => setCollapsed(false)}
          className="mx-3 grid size-11 place-items-center rounded-s-btn text-s-muted s-focus hover:bg-s-surface-2 hover:text-s-fg"
        >
          <svg
            viewBox="0 0 24 24"
            className="size-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M9 6l6 6-6 6" />
          </svg>
        </button>
      )}
      <nav aria-label="App" className="flex-1 overflow-y-auto px-3 py-2">
        {groups.map((g) => (
          <details key={g.name} open className="group/g mb-2">
            <summary
              className={`flex min-h-11 cursor-pointer list-none items-center justify-between rounded-s-sm px-3 text-xs font-semibold tracking-wider text-s-muted uppercase s-focus [&::-webkit-details-marker]:hidden ${collapsed ? "sr-only" : ""}`}
            >
              {g.name}
              <span
                aria-hidden="true"
                className="transition-transform duration-s group-open/g:rotate-90"
              >
                ›
              </span>
            </summary>
            <ul className="grid gap-0.5">
              {g.items.map((it) => (
                <li key={it.label}>
                  <a
                    href="#"
                    aria-current={active === it.label ? "page" : undefined}
                    aria-label={collapsed ? it.label : undefined}
                    title={collapsed ? it.label : undefined}
                    onClick={(e) => {
                      e.preventDefault()
                      setActive(it.label)
                    }}
                    className="flex min-h-11 items-center gap-3 rounded-s-btn px-3 text-sm font-medium text-s-muted s-focus transition-colors duration-s hover:bg-s-surface-2 hover:text-s-fg aria-[current=page]:bg-s-accent aria-[current=page]:text-s-accent-fg"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="size-5 shrink-0"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinejoin="round"
                      strokeLinecap="round"
                      aria-hidden="true"
                    >
                      <path d={it.icon} />
                    </svg>
                    {!collapsed && <span className="truncate">{it.label}</span>}
                  </a>
                </li>
              ))}
            </ul>
          </details>
        ))}
      </nav>
    </aside>
  )
}

export default function Demo({ variant = "expanded" }: { variant?: string }) {
  return (
    <div className="flex h-full min-h-[26rem] bg-s-bg-alt font-s-body text-s-fg">
      <Sidebar key={variant} collapsed={variant === "collapsed"} />
      <div className="min-w-0 flex-1 p-8" aria-hidden="true">
        <div className="h-8 w-2/3 max-w-48 rounded-s bg-s-surface-2" />
        <div className="mt-6 grid grid-cols-2 gap-4">
          <div className="h-28 rounded-s-lg bg-s-surface s-line" />
          <div className="h-28 rounded-s-lg bg-s-surface s-line" />
        </div>
      </div>
    </div>
  )
}

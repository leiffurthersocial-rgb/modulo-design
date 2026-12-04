"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef } from "react"
import { nav } from "@/lib/site"
import { cn } from "@/lib/cn"
import { Icon } from "@/components/ui/icons"

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function NavLinks() {
  const pathname = usePathname()
  return (
    <ul className="hidden items-center gap-1 md:flex">
      {nav.map((item) => {
        const active = isActive(pathname, item.href)
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "group m-target flex h-9 items-center gap-1.5 rounded-full px-3 text-sm transition-colors",
                active ? "bg-panel-2 text-ink" : "text-ink-2 hover:text-ink",
              )}
            >
              <span className="m-meta hidden xl:inline">{item.index}</span>
              {item.label}
            </Link>
          </li>
        )
      })}
    </ul>
  )
}

/** Below 768px the nav moves into a sheet. */
export function MobileNav() {
  const pathname = usePathname()
  const ref = useRef<HTMLDialogElement>(null)

  // Close the sheet after navigating.
  useEffect(() => {
    ref.current?.close()
  }, [pathname])

  return (
    <>
      <button
        type="button"
        className="m-icon-btn md:hidden"
        aria-label="Open menu"
        aria-haspopup="dialog"
        onClick={() => ref.current?.showModal()}
      >
        <Icon name="menu" />
      </button>
      <dialog
        ref={ref}
        aria-label="Menu"
        className="m-sheet m-0 mt-auto h-auto max-h-none w-full max-w-none rounded-t-3xl border-t border-line bg-panel p-0 pb-[max(1rem,env(safe-area-inset-bottom))] text-ink backdrop:bg-black/40"
        onClick={(e) => e.target === ref.current && ref.current?.close()}
      >
        <div className="flex items-center justify-between px-5 pt-3 pb-1">
          <span className="m-meta">Menu</span>
          <button
            type="button"
            className="m-icon-btn"
            onClick={() => ref.current?.close()}
            aria-label="Close menu"
          >
            <Icon name="close" />
          </button>
        </div>
        <ul className="px-3 pb-2">
          {nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive(pathname, item.href) ? "page" : undefined}
                className="flex min-h-14 items-center gap-4 rounded-2xl px-3 text-2xl font-medium tracking-tight aria-[current=page]:bg-panel-2"
              >
                <span className="m-meta w-6">{item.index}</span>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </dialog>
    </>
  )
}

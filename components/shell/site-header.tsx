import Link from "next/link"
import { LogoMark } from "./logo"
import { NavLinks, MobileNav } from "./nav-links"
import { SearchButton } from "./command-palette"
import { ThemeToggle } from "./theme-toggle"
import { GridToggle } from "./grid-overlay"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas/85 pt-[env(safe-area-inset-top)] backdrop-blur-md backdrop-saturate-150">
      <nav aria-label="Main" className="m-container flex h-[var(--m-header-h)] items-center gap-2">
        <Link
          href="/"
          className="m-target mr-2 -ml-1 flex items-center gap-2.5 rounded-lg px-1"
          aria-label="Modulo Design — home"
        >
          <LogoMark />
          <span className="text-[1.0625rem] font-semibold tracking-tight">Modulo</span>
        </Link>
        <NavLinks />
        <div className="ml-auto flex items-center gap-1">
          <div className="hidden lg:block">
            <SearchButton />
          </div>
          <div className="lg:hidden">
            <SearchButton compact />
          </div>
          <GridToggle />
          <ThemeToggle />
          <MobileNav />
        </div>
      </nav>
    </header>
  )
}

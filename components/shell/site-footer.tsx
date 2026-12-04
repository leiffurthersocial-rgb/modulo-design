import Link from "next/link"
import { nav, site } from "@/lib/site"
import { LogoMark } from "./logo"
import { ShortcutsButton } from "./shortcuts-button"

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line pb-[max(2rem,env(safe-area-inset-bottom))]">
      <div className="m-container grid gap-10 py-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="flex items-center gap-2.5">
            <LogoMark size={18} />
            <span className="font-semibold tracking-tight">{site.name}</span>
          </div>
          <p className="mt-4 max-w-sm text-sm text-ink-2">
            Every exhibit is live, interactive and built from tokens. Brands shown are fictional;
            styles are labelled “inspired” and never copy real companies.
          </p>
        </div>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-1 md:col-span-4">
          {nav.map((n) => (
            <li key={n.href}>
              <Link
                href={n.href}
                className="m-target flex items-center gap-2 py-1.5 text-sm text-ink-2 hover:text-ink"
              >
                <span className="m-meta">{n.index}</span>
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex items-start md:col-span-3 md:justify-end">
          <ShortcutsButton />
        </div>
      </div>
      <div className="m-container flex flex-wrap justify-between gap-2">
        <p className="m-meta">© {"2026"} Modulo Design</p>
        <p className="m-meta">Fonts: open-licensed (Google Fonts / Fontsource)</p>
      </div>
    </footer>
  )
}

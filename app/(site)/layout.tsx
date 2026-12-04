import { ViewTransition } from "react"
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { SiteHeader } from "@/components/shell/site-header"
import { SiteFooter } from "@/components/shell/site-footer"
import { CommandPalette } from "@/components/shell/command-palette"
import { GlobalHotkeys } from "@/components/shell/global-hotkeys"
import { GridOverlay } from "@/components/shell/grid-overlay"

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <a
        href="#main"
        className="fixed top-2 left-2 z-[100] -translate-y-16 rounded-full bg-ink px-4 py-2 text-sm text-canvas focus:translate-y-0"
      >
        Skip to content
      </a>
      <SiteHeader />
      <ViewTransition>
        <main id="main" className="min-h-[70vh]">
          {children}
        </main>
      </ViewTransition>
      <SiteFooter />
      <GridOverlay />
      <CommandPalette />
      <GlobalHotkeys />
      {/* Only on Vercel: the scripts are served by the platform. */}
      {process.env.VERCEL && (
        <>
          <Analytics />
          <SpeedInsights />
        </>
      )}
    </>
  )
}

import type { Metadata } from "next"
import { PreviewBridge } from "@/components/preview/preview-bridge"
import { DEFAULT_STYLE } from "@/lib/registry/styles"

export const metadata: Metadata = {
  robots: { index: false, follow: false },
}

/**
 * Applies `?style=` to <html> before first paint, so the isolated document is
 * skinned from its first frame. Unknown values fall back to the default style.
 */
const script = `(()=>{var d=document.documentElement,s=new URLSearchParams(location.search).get("style");d.dataset.preview="";d.dataset.style=s&&/^[a-z0-9-]{1,40}$/.test(s)?s:${JSON.stringify(DEFAULT_STYLE)}})()`

export default function PreviewLayout({ children }: LayoutProps<"/preview">) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <PreviewBridge />
      {children}
    </>
  )
}

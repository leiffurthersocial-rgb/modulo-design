import type { Metadata } from "next"
import { PreviewBridge } from "@/components/preview/preview-bridge"
import { stylePrepaintScript } from "@/lib/style-rules"

export const metadata: Metadata = {
  robots: { index: false, follow: false },
}

/**
 * Applies `?style=` (tokens + structural rules) to <html> before first paint,
 * so the isolated document is skinned from its first frame.
 */
export default function PreviewLayout({ children }: LayoutProps<"/preview">) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: stylePrepaintScript() }} />
      <PreviewBridge />
      {children}
    </>
  )
}

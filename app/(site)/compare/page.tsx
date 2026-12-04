import type { Metadata } from "next"
import { Suspense } from "react"
import { PageIntro } from "@/components/shell/page-intro"
import { ComparePageViewer } from "@/components/viewer/compare-page-viewer"

export const metadata: Metadata = {
  title: "Compare",
  description: "Two design styles side by side on the same sample site, with synced scrolling.",
}

export default function ComparePage() {
  return (
    <>
      <PageIntro index="04" label="Compare" title="Same site, two styles.">
        Side by side or as a wipe, with scrolling synced section by section. Drag the divider, swap
        sides, flip pages — the URL keeps the comparison shareable.
      </PageIntro>
      <section aria-label="Comparison" className="m-container">
        <Suspense
          fallback={<div className="h-[min(80vh,64rem)] rounded-2xl border border-line bg-panel" />}
        >
          <ComparePageViewer />
        </Suspense>
      </section>
    </>
  )
}

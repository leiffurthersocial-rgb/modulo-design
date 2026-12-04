import type { Metadata } from "next"
import { Suspense } from "react"
import { PageIntro } from "@/components/shell/page-intro"
import { CompareView } from "@/components/styles/compare-view"

export const metadata: Metadata = {
  title: "Compare",
  description: "Two design styles side by side on the same sample site.",
}

export default function ComparePage() {
  return (
    <>
      <PageIntro index="04" label="Compare" title="Same site, two styles.">
        Pick any two styles and see the same content side by side. The URL captures the pair, so you
        can share a comparison.
      </PageIntro>
      <Suspense fallback={<div className="m-container h-96" />}>
        <CompareView />
      </Suspense>
    </>
  )
}

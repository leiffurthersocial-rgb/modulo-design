import type { Metadata } from "next"
import { PageIntro } from "@/components/shell/page-intro"
import { CollectionsView } from "@/components/collections-view"

export const metadata: Metadata = {
  title: "Collections",
  description: "Your saved styles, elements and showcases — stored locally on this device.",
  robots: { index: false },
}

export default function CollectionsPage() {
  return (
    <>
      <PageIntro index="05" label="Collections" title="Your collection.">
        Saved styles, elements and showcases. Stored in this browser only.
      </PageIntro>
      <CollectionsView />
    </>
  )
}

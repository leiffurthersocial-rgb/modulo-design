import type { Metadata } from "next"
import { Suspense } from "react"
import { PageIntro } from "@/components/shell/page-intro"
import { ElementsLibrary } from "@/components/element-ui/elements-library"
import { categories, elements } from "@/lib/registry/elements"

export const metadata: Metadata = {
  title: "Elements",
  description:
    "A searchable library of live, interactive UI elements with variants and copyable React + Tailwind source.",
}

export default function ElementsPage() {
  return (
    <>
      <PageIntro index="03" label="Elements" title="Live parts, real source.">
        {elements.length} elements across {categories.length} categories — each one interactive,
        token-driven, and copyable straight from the file that renders it.
      </PageIntro>
      <Suspense fallback={<div className="m-container h-96" />}>
        <ElementsLibrary />
      </Suspense>
    </>
  )
}

import type { Metadata } from "next"
import { PageIntro } from "@/components/shell/page-intro"
import { ShowcaseCard } from "@/components/cards/showcase-card"
import { showcases } from "@/lib/registry/showcases"

export const metadata: Metadata = {
  title: "Showcases",
  description:
    "Original, fully built sites — each designed from scratch for a single style, with its own fictional brand.",
}

export default function ShowcasesPage() {
  return (
    <>
      <PageIntro index="02" label="Showcases" title="Sites made for one style.">
        Not re-skins: each showcase is an original, scrollable, animated site with its own fictional
        brand, content and layout — chosen to suit its style.
      </PageIntro>
      <section aria-label="Showcases" className="m-container">
        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {showcases.map((s, i) => (
            <li key={s.slug}>
              <ShowcaseCard showcase={s} index={i} />
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}

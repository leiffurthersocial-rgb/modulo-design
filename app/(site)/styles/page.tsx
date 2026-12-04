import type { Metadata } from "next"
import { PageIntro } from "@/components/shell/page-intro"
import { StyleCard, PlannedStyleCard } from "@/components/cards/style-card"
import { plannedStyles, readyStyles } from "@/lib/registry/styles"

export const metadata: Metadata = {
  title: "Styles",
  description:
    "Web design styles rendered live on one shared sample site — switch, compare and inspect their tokens.",
}

export default function StylesPage() {
  return (
    <>
      <PageIntro index="01" label="Styles" title="One site, many skins.">
        Each style is a token set plus a few structural rules. The same Lumen sample site renders in
        every one of them — live, not as screenshots.
      </PageIntro>
      <section aria-label="Live styles" className="m-container">
        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {readyStyles.map((s, i) => (
            <li key={s.slug}>
              <StyleCard style={s} index={i} />
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="studio" className="m-container mt-20">
        <div className="flex items-end justify-between border-b border-line pb-4">
          <h2 id="studio" className="text-2xl font-semibold tracking-tight">
            In the studio
          </h2>
          <span className="m-meta">{plannedStyles.length} styles in progress</span>
        </div>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {plannedStyles.map((s) => (
            <li key={s.slug}>
              <PlannedStyleCard style={s} />
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}

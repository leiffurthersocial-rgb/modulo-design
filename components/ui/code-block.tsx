import type { HighlightedSource } from "@/lib/source"
import { CopyButton } from "./copy-button"

/** Build-time highlighted source with a copy button. `html` comes from Shiki. */
export function CodeBlock({ source, label }: { source: HighlightedSource; label?: string }) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-line bg-panel">
      <figcaption className="flex items-center justify-between gap-3 border-b border-line py-1.5 pr-1.5 pl-4">
        <span className="m-meta truncate">{label ?? source.path}</span>
        <CopyButton text={source.code} />
      </figcaption>
      <div
        className="m-code max-h-[32rem] overflow-auto"
        // Shiki output of a repository file, produced at build time.
        dangerouslySetInnerHTML={{ __html: source.html }}
      />
    </figure>
  )
}

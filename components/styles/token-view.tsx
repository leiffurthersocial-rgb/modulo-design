import type { Token } from "@/lib/tokens/parse"
import type { ContrastCheck } from "@/lib/tokens/parse"

const groupTitle: Record<Token["group"], string> = {
  color: "Colour",
  type: "Type",
  radius: "Radius & borders",
  shadow: "Shadows",
  space: "Spacing",
  motion: "Motion",
  effect: "Effects",
}

/** Renders a style's parsed tokens with live samples (inside its own data-style scope). */
export function TokenView({
  slug,
  tokens,
  contrast,
}: {
  slug: string
  tokens: Token[]
  contrast: ContrastCheck[]
}) {
  const groups = (Object.keys(groupTitle) as Token["group"][]).map((g) => ({
    g,
    items: tokens.filter((t) => t.group === g),
  }))
  const colors = tokens.filter((t) => t.group === "color" && t.value.startsWith("#"))

  return (
    <div className="grid gap-10">
      {/* Colour swatches */}
      <div>
        <h3 className="m-meta mb-3">Colour</h3>
        <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
          {colors.map((t) => (
            <li key={t.name} className="overflow-hidden rounded-xl border border-line bg-panel">
              <div className="h-16" style={{ background: t.value }} />
              <div className="px-3 py-2">
                <p className="truncate font-mono text-xs">{t.name.replace("--s-", "")}</p>
                <p className="m-meta">{t.value}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Type specimen */}
      <div>
        <h3 className="m-meta mb-3">Type</h3>
        <div data-style={slug} className="overflow-hidden rounded-xl border border-line p-6 md:p-8">
          <p className="s-eyebrow">Eyebrow · label</p>
          <p className="s-display mt-2 text-[clamp(2.25rem,5vw,4rem)]">Light, made simple.</p>
          <p className="s-muted mt-3 max-w-xl">
            Body copy sets the reading rhythm. Lumen adapts colour temperature through the day, so
            evenings feel warm and mornings feel bright.
          </p>
          <p className="mt-4 font-s-mono text-sm">
            const lumen = await connect(&quot;living-room&quot;)
          </p>
        </div>
      </div>

      {/* Radius / shadow / buttons */}
      <div>
        <h3 className="m-meta mb-3">Surfaces & controls</h3>
        <div
          data-style={slug}
          className="grid gap-6 rounded-xl border border-line p-6 sm:grid-cols-3 md:p-8"
        >
          {(["sm", "", "lg"] as const).map((k) => (
            <div
              key={k || "md"}
              className="s-surface grid h-24 place-items-center text-sm"
              style={{
                borderRadius: `var(--s-radius${k ? `-${k}` : ""})`,
                boxShadow: `var(--s-shadow${k ? `-${k}` : ""})`,
              }}
            >
              radius{k ? `-${k}` : ""} · shadow{k ? `-${k}` : ""}
            </div>
          ))}
          <div className="flex flex-wrap gap-3 sm:col-span-3">
            <span className="s-btn s-btn-primary">Primary</span>
            <span className="s-btn s-btn-secondary">Secondary</span>
            <span className="s-btn s-btn-ghost">Ghost</span>
          </div>
        </div>
      </div>

      {/* Contrast */}
      <div>
        <h3 className="m-meta mb-3">Contrast (WCAG)</h3>
        <ul className="divide-y divide-line overflow-hidden rounded-xl border border-line bg-panel">
          {contrast.map((c) => (
            <li key={c.label} className="flex items-center gap-3 px-4 py-2.5 text-sm">
              <span
                className="grid h-8 w-12 shrink-0 place-items-center rounded-md text-xs font-semibold ring-1 ring-line"
                style={{ background: c.bg, color: c.fg }}
                aria-hidden="true"
              >
                Aa
              </span>
              <span className="flex-1">{c.label}</span>
              <span className="font-mono text-xs tabular-nums">{c.ratio.toFixed(2)}:1</span>
              <span className={`m-meta w-16 text-right ${c.pass ? "!text-ink-2" : "!text-accent"}`}>
                {c.pass ? `✓ ≥ ${c.min}` : `✗ < ${c.min}`}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* All tokens, grouped */}
      <div>
        <h3 className="m-meta mb-3">All tokens</h3>
        <div className="grid gap-4 md:grid-cols-2">
          {groups
            .filter(({ items }) => items.length > 0)
            .map(({ g, items }) => (
              <div key={g} className="overflow-hidden rounded-xl border border-line bg-panel">
                <p className="border-b border-line px-4 py-2 text-sm font-medium">
                  {groupTitle[g]}
                </p>
                <dl className="divide-y divide-line">
                  {items.map((t) => (
                    <div
                      key={t.name}
                      className="grid grid-cols-[minmax(0,10rem)_1fr] gap-3 px-4 py-2"
                    >
                      <dt className="truncate font-mono text-xs text-ink-2">{t.name}</dt>
                      <dd className="font-mono text-xs break-words">{t.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
        </div>
      </div>
    </div>
  )
}

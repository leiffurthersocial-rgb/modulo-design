import { DEFAULT_STYLE, readyStyles } from "./registry/styles"

/**
 * Registry `rules` → `data-*` attributes on the styled document. Generic CSS
 * (e.g. `[data-hero="split"] .l-hero`) turns them into structure, so swapping a
 * style re-lays-out the sample site without re-rendering React.
 */
export const RULE_KEYS = ["hero", "surface", "eyebrow", "density"] as const

export const ruleMap: Record<
  string,
  Record<(typeof RULE_KEYS)[number], string>
> = Object.fromEntries(
  readyStyles.map((s) => [
    s.slug,
    {
      hero: s.rules.hero,
      surface: s.rules.surface,
      eyebrow: s.rules.eyebrow,
      density: s.rules.density,
    },
  ]),
)

/** Applies a style + its rules to an element (used inside preview documents). */
export function applyStyle(el: HTMLElement, slug: string): boolean {
  const rules = ruleMap[slug]
  if (!rules) return false
  el.dataset.style = slug
  for (const k of RULE_KEYS) el.dataset[k] = rules[k]
  return true
}

/** Inline, pre-paint version of `applyStyle` driven by `?style=`. */
export function stylePrepaintScript(): string {
  return `(()=>{var d=document.documentElement,m=${JSON.stringify(ruleMap)},s=new URLSearchParams(location.search).get("style");if(!m[s])s=${JSON.stringify(DEFAULT_STYLE)};d.dataset.preview="";d.dataset.style=s;for(var k in m[s])d.dataset[k]=m[s][k]})()`
}

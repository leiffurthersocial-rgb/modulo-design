/**
 * Parses a style token file (`styles/tokens/<slug>.css`) into grouped tokens and
 * provides WCAG contrast helpers. Dependency-free and extension-explicit so it can
 * run under plain Node (`scripts/check-tokens.mts`) as well as inside Next.
 */

export type TokenGroup = "color" | "type" | "radius" | "shadow" | "space" | "motion" | "effect"

export type Token = { name: string; value: string; group: TokenGroup }

export type ParsedTokens = {
  slug: string
  tokens: Token[]
  map: Record<string, string>
}

const GROUP_RE = /\/\*\s*(color|type|radius|shadow|space|motion|effect)\s*\*\//

/** Extracts the `[data-style="<slug>"] { … }` token block (the first one in the file). */
export function parseTokenCss(slug: string, css: string): ParsedTokens {
  const open = css.indexOf(`[data-style="${slug}"] {`)
  if (open === -1) throw new Error(`No [data-style="${slug}"] block found`)
  const start = css.indexOf("{", open) + 1
  const end = css.indexOf("\n}", start)
  const body = css.slice(start, end)

  const tokens: Token[] = []
  const map: Record<string, string> = {}
  let group: TokenGroup = "color"
  // Declarations may span lines (gradients, multi-shadows), so walk statement by statement.
  let buffer = ""
  for (const line of body.split("\n")) {
    const g = line.match(GROUP_RE)
    if (g && !buffer) {
      group = g[1] as TokenGroup
      continue
    }
    buffer += (buffer ? "\n" : "") + line
    if (!buffer.trimEnd().endsWith(";")) continue
    const m = buffer.match(/^\s*(--s-[\w-]+)\s*:\s*([\s\S]+?);\s*$/)
    buffer = ""
    if (!m) continue
    const name = m[1]!
    const value = m[2]!.replace(/\s+/g, " ").trim()
    tokens.push({ name, value, group })
    map[name] = value
  }
  return { slug, tokens, map }
}

// ---------------------------------------------------------------------------
// Colour + contrast

export type RGBA = { r: number; g: number; b: number; a: number }

export function parseHex(input: string): RGBA | null {
  const hex = input.trim().replace(/^#/, "")
  if (!/^([0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(hex)) return null
  const full =
    hex.length <= 4
      ? hex
          .split("")
          .map((c) => c + c)
          .join("")
      : hex
  const n = (i: number) => parseInt(full.slice(i, i + 2), 16)
  return { r: n(0), g: n(2), b: n(4), a: full.length === 8 ? n(6) / 255 : 1 }
}

/** Composites a (possibly translucent) colour over an opaque backdrop. */
export function over(top: RGBA, bottom: RGBA): RGBA {
  const a = top.a
  return {
    r: top.r * a + bottom.r * (1 - a),
    g: top.g * a + bottom.g * (1 - a),
    b: top.b * a + bottom.b * (1 - a),
    a: 1,
  }
}

function channel(c: number): number {
  const s = c / 255
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
}

export function luminance(c: RGBA): number {
  return 0.2126 * channel(c.r) + 0.7152 * channel(c.g) + 0.0722 * channel(c.b)
}

export function contrastRatio(a: RGBA, b: RGBA): number {
  const l1 = luminance(a)
  const l2 = luminance(b)
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)
}

export type ContrastCheck = {
  fg: string
  bg: string
  ratio: number
  min: number
  pass: boolean
  label: string
}

/**
 * The pairs every style must pass. Text pairs need 4.5:1 (WCAG AA body text);
 * the accent-on-canvas pair is a UI/large-text pair and needs 3:1.
 */
export const CONTRAST_PAIRS: { fg: string; bg: string; min: number; label: string }[] = [
  { fg: "--s-fg", bg: "--s-bg", min: 4.5, label: "Body text on canvas" },
  { fg: "--s-fg-muted", bg: "--s-bg", min: 4.5, label: "Muted text on canvas" },
  { fg: "--s-fg", bg: "--s-surface", min: 4.5, label: "Body text on surface" },
  { fg: "--s-fg-muted", bg: "--s-surface", min: 4.5, label: "Muted text on surface" },
  { fg: "--s-fg", bg: "--s-bg-alt", min: 4.5, label: "Body text on alt canvas" },
  { fg: "--s-accent-fg", bg: "--s-accent", min: 4.5, label: "Button label on accent" },
  { fg: "--s-accent", bg: "--s-bg", min: 3, label: "Accent on canvas (UI)" },
  { fg: "--s-accent", bg: "--s-surface", min: 3, label: "Accent on surface (UI)" },
]

export function checkContrast(parsed: ParsedTokens): ContrastCheck[] {
  const canvas = parseHex(parsed.map["--s-bg"] ?? "")
  if (!canvas) throw new Error(`${parsed.slug}: --s-bg must be an opaque hex colour`)
  const resolve = (name: string): RGBA => {
    const c = parseHex(parsed.map[name] ?? "")
    if (!c) throw new Error(`${parsed.slug}: ${name} must be a hex colour`)
    return c.a < 1 ? over(c, canvas) : c
  }
  return CONTRAST_PAIRS.map(({ fg, bg, min, label }) => {
    const bgc = resolve(bg)
    const fgc = parseHex(parsed.map[fg] ?? "")
    if (!fgc) throw new Error(`${parsed.slug}: ${fg} must be a hex colour`)
    const ratio = contrastRatio(fgc.a < 1 ? over(fgc, bgc) : fgc, bgc)
    return {
      fg: parsed.map[fg]!,
      bg: parsed.map[bg]!,
      ratio: Math.round(ratio * 100) / 100,
      min,
      pass: ratio >= min,
      label,
    }
  })
}

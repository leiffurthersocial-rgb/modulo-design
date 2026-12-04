import "server-only"
import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { cacheLife } from "next/cache"
import { codeToHtml } from "shiki"
import { parseTokenCss, checkContrast, type ParsedTokens, type ContrastCheck } from "./tokens/parse"

const SAFE = /^[a-z0-9-]+$/

/**
 * Reads source files at build time. Code-copy panels show exactly what is on
 * disk — the same module that renders the live preview — never a duplicate.
 * Paths are statically scoped to two folders so file tracing stays small.
 */
export async function readRepoFile(relPath: string): Promise<string | null> {
  "use cache"
  cacheLife("max")
  const parts = relPath.split("/")
  try {
    if (parts[0] === "components" && parts[1] === "elements" && parts.length === 5) {
      const [, , category, slug, file] = parts as [string, string, string, string, string]
      if (!SAFE.test(category) || !SAFE.test(slug) || !/^index\.(tsx|html)$/.test(file)) return null
      return await readFile(
        join(process.cwd(), "components", "elements", category, slug, file),
        "utf8",
      )
    }
    if (parts[0] === "styles" && parts[1] === "tokens" && parts.length === 3) {
      const file = parts[2]!
      if (!/^[a-z0-9-]+\.css$/.test(file)) return null
      return await readFile(join(process.cwd(), "styles", "tokens", file), "utf8")
    }
  } catch {
    return null
  }
  return null
}

export type HighlightedSource = { path: string; code: string; html: string; lang: string }

export async function highlightFile(relPath: string): Promise<HighlightedSource | null> {
  "use cache"
  cacheLife("max")
  const code = await readRepoFile(relPath)
  if (code == null) return null
  const lang = relPath.split(".").pop() ?? "txt"
  const html = await codeToHtml(code, {
    lang,
    themes: { light: "github-light", dark: "github-dark-dimmed" },
    defaultColor: false,
  })
  return { path: relPath, code, html, lang }
}

export async function getStyleTokens(
  slug: string,
): Promise<{ parsed: ParsedTokens; contrast: ContrastCheck[]; source: string } | null> {
  "use cache"
  cacheLife("max")
  const source = await readRepoFile(`styles/tokens/${slug}.css`)
  if (source == null) return null
  const parsed = parseTokenCss(slug, source)
  return { parsed, contrast: checkContrast(parsed), source }
}

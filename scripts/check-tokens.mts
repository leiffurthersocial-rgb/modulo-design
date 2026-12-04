/**
 * Validates every style token file:
 *  - each `ready` style in the registry has `styles/tokens/<slug>.css`, imported in index.css
 *  - every token in the base contract is defined
 *  - WCAG contrast pairs pass
 *
 * Run: `npm run check:tokens` (Node ≥ 22.18 strips TypeScript natively).
 */
import { readFileSync, existsSync } from "node:fs"
import { join } from "node:path"
import { parseTokenCss, checkContrast } from "../lib/tokens/parse.ts"
import { styles } from "../lib/registry/styles.ts"

const root = join(import.meta.dirname, "..")
const dir = join(root, "styles/tokens")
const index = readFileSync(join(dir, "index.css"), "utf8")

// Contract = every --s-* name declared in base.css :root block.
const base = readFileSync(join(dir, "base.css"), "utf8")
const rootBlock = base.slice(base.indexOf(":root {"), base.indexOf("\n}", base.indexOf(":root {")))
const contract = [...rootBlock.matchAll(/(--s-[\w-]+)\s*:/g)].map((m) => m[1]!)

let failures = 0
const fail = (msg: string) => {
  failures++
  console.error(`  ✗ ${msg}`)
}

for (const style of styles.filter((s) => s.status === "ready")) {
  console.log(`\n${style.name} (${style.slug})`)
  const file = join(dir, `${style.slug}.css`)
  if (!existsSync(file)) {
    fail(`missing styles/tokens/${style.slug}.css`)
    continue
  }
  if (!index.includes(`./${style.slug}.css`)) fail(`not imported in styles/tokens/index.css`)

  const parsed = parseTokenCss(style.slug, readFileSync(file, "utf8"))
  for (const name of contract) if (!(name in parsed.map)) fail(`missing token ${name}`)

  for (const c of checkContrast(parsed)) {
    const line = `${c.label.padEnd(26)} ${String(c.ratio).padStart(5)}:1 (min ${c.min})  ${c.fg} on ${c.bg}`
    if (c.pass) console.log(`  ✓ ${line}`)
    else fail(line)
  }
}

if (failures) {
  console.error(`\n${failures} token problem(s).`)
  process.exit(1)
}
console.log("\nAll ready styles pass the token contract and contrast checks.")

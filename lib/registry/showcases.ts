import type { ShowcaseEntry } from "./types"

/**
 * Showcase registry. Each showcase is a self-contained, original site at
 * `showcases/<slug>/` built from scratch for one style, with its own fictional brand.
 */
export const showcases: ShowcaseEntry[] = [
  {
    slug: "aural-one",
    name: "Product launch",
    brand: "Aural One",
    style: "apple-minimal",
    description:
      "A minimal, scroll-revealed launch page for a fictional pair of over-ear headphones.",
    status: "planned",
    tags: ["product", "launch", "hardware"],
    palette: ["#fbfbfd", "#1d1d1f", "#0066cc"],
    added: "2026-12-04",
  },
  {
    slug: "loudhouse",
    name: "Indie music label",
    brand: "Loudhouse Records",
    style: "neo-brutalism",
    description:
      "A loud, sticker-bright label site with a release grid, tour dates and a merch drop.",
    status: "planned",
    tags: ["music", "label", "bold"],
    palette: ["#ffd23f", "#111111", "#f84595"],
    added: "2026-12-04",
  },
  {
    slug: "maison-sel",
    name: "Luxury hotel",
    brand: "Maison Sel",
    style: "luxury",
    description: "A slow, serif-led coastal hotel with suites, dining and a reservation flow.",
    status: "planned",
    tags: ["hospitality", "luxury", "serif"],
    palette: ["#0e0d0b", "#efe8da", "#c8a96a"],
    added: "2026-12-04",
  },
  {
    slug: "raster-arkitekter",
    name: "Architecture studio",
    brand: "Raster Arkitekter",
    style: "swiss",
    description: "A grid-strict portfolio for a fictional architecture practice.",
    status: "planned",
    tags: ["architecture", "portfolio", "grid"],
    palette: ["#ffffff", "#111111", "#e3000f"],
    added: "2026-12-04",
  },
  {
    slug: "the-long-read",
    name: "Editorial magazine",
    brand: "The Long Read Quarterly",
    style: "editorial",
    description: "A longform magazine issue with features, columns and pull quotes.",
    status: "planned",
    tags: ["magazine", "longform", "serif"],
    palette: ["#f6f1e7", "#1b1a17", "#b4361f"],
    added: "2026-12-04",
  },
  {
    slug: "pixelorbit",
    name: "Game studio",
    brand: "Pixelorbit",
    style: "y2k",
    description: "A chrome-and-bubbles retro-futurist site for a fictional indie game studio.",
    status: "planned",
    tags: ["games", "retro", "y2k"],
    palette: ["#0b0b2a", "#9ef0ff", "#ff9ef7"],
    added: "2026-12-04",
  },
  {
    slug: "stackline",
    name: "Dev-tool SaaS",
    brand: "Stackline",
    style: "dark-tech",
    description: "A dark, glow-bordered site for a fictional deploy-preview platform.",
    status: "planned",
    tags: ["saas", "developer", "dark"],
    palette: ["#0a0b0f", "#8b7bff", "#3ee8c5"],
    added: "2026-12-04",
  },
]

export function getShowcase(slug: string): ShowcaseEntry | undefined {
  return showcases.find((s) => s.slug === slug)
}

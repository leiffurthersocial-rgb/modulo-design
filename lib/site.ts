export const site = {
  name: "Modulo Design",
  shortName: "Modulo",
  description:
    "A live gallery of web design styles. Render one site in any style, compare styles side by side, explore original showcase sites and copy real, interactive UI elements.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
}

export const nav = [
  { href: "/styles", label: "Styles", index: "01" },
  { href: "/showcases", label: "Showcases", index: "02" },
  { href: "/elements", label: "Elements", index: "03" },
  { href: "/compare", label: "Compare", index: "04" },
  { href: "/collections", label: "Collections", index: "05" },
] as const

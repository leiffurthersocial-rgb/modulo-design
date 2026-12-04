import { useId } from "react"

/**
 * Token-driven product illustrations (SVG). Light colour comes from the style's
 * accent, surfaces from its tokens — no photos, no real products.
 */
export function ProductArt({
  kind = "halo",
  finish = "var(--s-fg)",
  className,
  label,
}: {
  kind?: "halo" | "orb" | "line"
  finish?: string
  className?: string
  label?: string
}) {
  const id = useId().replace(/:/g, "")
  const glow = `glow-${id}`
  const cone = `cone-${id}`
  const light = `light-${id}`
  return (
    <svg
      viewBox="0 0 400 400"
      className={className}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <defs>
        <radialGradient id={glow}>
          <stop offset="0%" style={{ stopColor: "var(--s-accent)", stopOpacity: 0.55 }} />
          <stop offset="100%" style={{ stopColor: "var(--s-accent)", stopOpacity: 0 }} />
        </radialGradient>
        <linearGradient id={cone} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" style={{ stopColor: "var(--s-accent-2)", stopOpacity: 0.35 }} />
          <stop offset="100%" style={{ stopColor: "var(--s-accent-2)", stopOpacity: 0 }} />
        </linearGradient>
        <radialGradient id={light} cx="50%" cy="40%">
          <stop offset="0%" style={{ stopColor: "#ffffff" }} />
          <stop offset="55%" style={{ stopColor: "var(--s-accent-2)", stopOpacity: 0.9 }} />
          <stop offset="100%" style={{ stopColor: "var(--s-accent)", stopOpacity: 0.85 }} />
        </radialGradient>
      </defs>

      {kind === "halo" && (
        <g>
          <ellipse cx="200" cy="250" rx="190" ry="120" fill={`url(#${glow})`} />
          <path d="M70 250 L20 400 L380 400 L330 250 Z" fill={`url(#${cone})`} />
          <rect x="185" y="0" width="30" height="10" rx="3" fill={finish} />
          <line x1="200" y1="10" x2="200" y2="212" stroke={finish} strokeWidth="2.5" />
          <ellipse
            cx="200"
            cy="246"
            rx="132"
            ry="38"
            fill="none"
            stroke={`url(#${light})`}
            strokeWidth="10"
          />
          <ellipse
            cx="200"
            cy="240"
            rx="140"
            ry="42"
            fill="none"
            stroke={finish}
            strokeWidth="16"
          />
          <ellipse
            cx="200"
            cy="236"
            rx="140"
            ry="42"
            fill="none"
            stroke="#ffffff"
            strokeOpacity="0.25"
            strokeWidth="2"
          />
        </g>
      )}

      {kind === "orb" && (
        <g>
          <circle cx="200" cy="190" r="170" fill={`url(#${glow})`} />
          <circle cx="200" cy="180" r="112" fill={`url(#${light})`} />
          <ellipse cx="170" cy="140" rx="34" ry="20" fill="#ffffff" opacity="0.45" />
          <path d="M150 288 Q200 300 250 288 L262 352 Q200 366 138 352 Z" fill={finish} />
          <ellipse cx="200" cy="352" rx="62" ry="10" fill={finish} />
        </g>
      )}

      {kind === "line" && (
        <g>
          <ellipse cx="200" cy="210" rx="200" ry="90" fill={`url(#${glow})`} />
          <rect x="30" y="186" width="340" height="40" rx="20" fill={finish} />
          <rect x="40" y="196" width="320" height="20" rx="10" fill={`url(#${light})`} />
          <path d="M40 226 L0 330 L400 330 L360 226 Z" fill={`url(#${cone})`} />
        </g>
      )}
    </svg>
  )
}

export function LumenLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="12" cy="12" r="4.5" fill="var(--s-accent)" />
    </svg>
  )
}

const iconPaths = {
  sun: "M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0-15v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4",
  scenes: "M4 5h7v7H4zM13 5h7v4h-7zM13 11h7v8h-7zM4 14h7v5H4z",
  wave: "M2 12h3l2-6 3 12 3-9 2 5 2-2h5",
  offline: "M2 9a15 15 0 0 1 20 0M5 13a10 10 0 0 1 14 0M8.5 16.5a5 5 0 0 1 7 0M12 20h.01",
  leaf: "M5 19c0-8 5-14 15-14 0 10-6 15-14 15M5 19l7-7",
  bolt: "M13 2 4 14h7l-1 8 9-12h-7z",
  check: "M20 6 9 17l-5-5",
  star: "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z",
  arrow: "M5 12h14m-6-6 6 6-6 6",
  plus: "M12 5v14M5 12h14",
  menu: "M4 7h16M4 12h16M4 17h16",
} as const

export function LIcon({ name, className }: { name: keyof typeof iconPaths; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={iconPaths[name]} />
    </svg>
  )
}

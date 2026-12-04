/** The Modulo mark: a 3×3 module with one unit lit — "repeating units". */
export function LogoMark({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      {[0, 1, 2].flatMap((r) =>
        [0, 1, 2].map((c) => (
          <rect
            key={`${r}${c}`}
            x={1 + c * 8}
            y={1 + r * 8}
            width={6}
            height={6}
            rx={1.25}
            fill={r === 0 && c === 2 ? "var(--m-accent)" : "currentColor"}
            opacity={r === 0 && c === 2 ? 1 : 0.9 - (r + c) * 0.12}
          />
        )),
      )}
    </svg>
  )
}

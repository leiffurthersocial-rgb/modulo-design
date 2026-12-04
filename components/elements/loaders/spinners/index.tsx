"use client"

/**
 * Spinners — four token-coloured loading indicators, each with role="status"
 * and a visually hidden label. With reduced motion they slow to a gentle pulse
 * instead of spinning.
 */
export function Spinner({
  kind = "ring",
  label = "Loading",
}: {
  kind?: "ring" | "dots" | "bars" | "orbit"
  label?: string
}) {
  return (
    <span role="status" className="inline-grid place-items-center text-s-accent">
      <span className="sr-only">{label}</span>
      {kind === "ring" && (
        <span
          aria-hidden="true"
          className="spin-ring size-10 rounded-full border-4 border-current border-t-transparent"
        />
      )}
      {kind === "dots" && (
        <span aria-hidden="true" className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="spin-dot size-3 rounded-full bg-current"
              style={{ animationDelay: `${i * 140}ms` }}
            />
          ))}
        </span>
      )}
      {kind === "bars" && (
        <span aria-hidden="true" className="flex h-10 items-center gap-1">
          {[0, 1, 2, 3, 4].map((i) => (
            <span
              key={i}
              className="spin-bar h-full w-1.5 rounded-full bg-current"
              style={{ animationDelay: `${i * 90}ms` }}
            />
          ))}
        </span>
      )}
      {kind === "orbit" && (
        <span aria-hidden="true" className="spin-ring relative size-12 [animation-duration:1.4s]">
          <span className="absolute inset-0 rounded-full border-2 border-current opacity-20" />
          <span className="absolute -top-1 left-1/2 size-3 -translate-x-1/2 rounded-full bg-current" />
          <span className="absolute -bottom-1 left-1/2 size-2 -translate-x-1/2 rounded-full bg-s-accent-2" />
        </span>
      )}
      <style>{`
        .spin-ring { animation: spin 800ms linear infinite; }
        .spin-dot { animation: spin-dot 900ms ease-in-out infinite both; }
        .spin-bar { animation: spin-bar 900ms ease-in-out infinite; transform-origin: center; }
        @keyframes spin { to { transform: rotate(360deg) } }
        @keyframes spin-dot { 0%, 80%, 100% { transform: scale(.5); opacity: .4 } 40% { transform: scale(1); opacity: 1 } }
        @keyframes spin-bar { 0%, 100% { transform: scaleY(.35) } 50% { transform: scaleY(1) } }
        @keyframes spin-calm { 50% { opacity: .35 } }
        @media (prefers-reduced-motion: reduce) {
          .spin-ring, .spin-dot, .spin-bar { animation: spin-calm 1.6s ease-in-out infinite; transform: none; }
        }
      `}</style>
    </span>
  )
}

export default function Demo({ variant = "all" }: { variant?: string }) {
  const kinds = ["ring", "dots", "bars", "orbit"] as const
  return (
    <div className="grid min-h-full grid-cols-[minmax(0,1fr)] place-items-center p-10 font-s-body text-s-fg">
      {variant === "all" ? (
        <ul className="grid grid-cols-2 gap-6 sm:grid-cols-4">
          {kinds.map((k) => (
            <li
              key={k}
              className="grid size-28 place-items-center rounded-s-lg bg-s-surface s-line"
            >
              <Spinner kind={k} label={`Loading (${k})`} />
            </li>
          ))}
        </ul>
      ) : (
        <button
          type="button"
          disabled
          className="s-btn s-btn-primary gap-3 disabled:cursor-progress"
        >
          <span className="scale-50 text-s-accent-fg [&_*]:!text-current">
            <Spinner kind="ring" label="Saving" />
          </span>
          Saving…
        </button>
      )}
    </div>
  )
}
